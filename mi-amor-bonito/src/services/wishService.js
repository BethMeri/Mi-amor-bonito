import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { SEED_WISHES, WISHES_STORAGE_KEY } from '../data/config';

const COLLECTION_NAME = 'deseos';

function loadLocal() {
  try {
    const raw = localStorage.getItem(WISHES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Respaldo con deseos iniciales si localStorage no está disponible
  }
  return SEED_WISHES;
}

function saveLocal(list) {
  try {
    localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignora errores de cuota de almacenamiento
  }
}

export const wishService = {
  isLive: isFirebaseConfigured,

  // Compatibilidad con llamadas antiguas que esperen load/save
  load() {
    return loadLocal();
  },

  save(list) {
    saveLocal(list);
  },

  subscribe(callback, onError) {
    if (!isFirebaseConfigured || !db) {
      callback(loadLocal());
      return () => {};
    }

    return onSnapshot(
      collection(db, COLLECTION_NAME),
      (snapshot) => {
        const items = snapshot.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
        callback(items);
      },
      (err) => {
        console.error('Error escuchando deseos en Firebase:', err);
        if (onError) onError(err);
        callback(loadLocal());
      }
    );
  },

  async add(wishData, currentList = []) {
    const payload = {
      text: wishData.text,
      color: wishData.color,
      x: wishData.x,
      y: wishData.y,
      author: wishData.author,
      date: wishData.date || 'Deseo 2027 ✨',
      createdAt: Date.now(),
    };

    if (!isFirebaseConfigured || !db) {
      const localItem = { id: `wish-${Date.now()}`, ...payload };
      const updated = [...currentList, localItem];
      saveLocal(updated);
      return { item: localItem, nextList: updated, synced: false };
    }

    const ref = await addDoc(collection(db, COLLECTION_NAME), payload);
    const savedItem = { id: ref.id, ...payload };
    return { item: savedItem, nextList: [...currentList, savedItem], synced: true };
  },

  async remove(id, currentList = []) {
    if (!isFirebaseConfigured || !db) {
      const updated = currentList.filter((w) => w.id !== id);
      saveLocal(updated);
      return { nextList: updated, synced: false };
    }

    await deleteDoc(doc(db, COLLECTION_NAME, id));
    return { nextList: currentList.filter((w) => w.id !== id), synced: true };
  },
};