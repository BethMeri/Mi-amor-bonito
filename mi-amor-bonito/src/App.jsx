import { useState, useRef, useCallback, useEffect } from 'react';
import { Star, X } from 'lucide-react';
import { CONFIG, MONTHS_DATA, LETTER_PARAGRAPHS } from './data/config';
import { wishService } from './services/wishService';
import { useConfetti } from './hooks/useConfetti';
import { useSnowmanAudio } from './hooks/useSnowmanAudio';

import AtmosphereBackground from './components/AtmosphereBackground';
import IntroOverlay from './components/IntroOverlay';
import TreeAndWishesView from './components/TreeAndWishesView';
import SurpriseScratchView from './components/SurpriseScratchView';
import LetterView from './components/LetterView';
import MonthGalleryModal from './components/MonthGalleryModal';
import VoiceBellModal from './components/VoiceBellModal';
import BottomNav from './components/BottomNav';
import MusicPlayerWidget from './components/MusicPlayerWidget';
import TabbyCat from './components/TabbyCat';

export default function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  const [activeTab, setActiveTab] = useState('arbol');

  // Meses y galería 2x2
  const [openedMonths, setOpenedMonths] = useState(() => new Set());
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(null);
  const [customPhotos, setCustomPhotos] = useState({});
  const [lightboxIdx, setLightboxIdx] = useState(null);

  // Modales auxiliares
  const [starModalOpen, setStarModalOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [catModal, setCatModal] = useState(null);
  const [floatingHearts, setFloatingHearts] = useState([]);

  // Deseos 2027 (respaldo local inicial + suscripción en tiempo real a Firestore)
  const [wishes, setWishes] = useState(() => wishService.load());
  const [wishText, setWishText] = useState('');
  const [wishAuthor, setWishAuthor] = useState(CONFIG.wishAuthors[0] || 'Betzabeth');
  const [wishColor, setWishColor] = useState(CONFIG.wishColors[0] || '#f6c96e');
  const [selectedWish, setSelectedWish] = useState(null);
  const [shootingStarActive, setShootingStarActive] = useState(false);

  // Estado del raspa y descubre elevado aquí para que no se reinicie al cambiar de pestaña
  const [scratchPercent, setScratchPercent] = useState(0);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const scratchRevealedRef = useRef(false);

  // Estado de la carta del 23
  const [letterOpened, setLetterOpened] = useState(false);
  const [typedParagraphs, setTypedParagraphs] = useState([]);
  const [typingDone, setTypingDone] = useState(false);
  const typewriterTimerRef = useRef(null);

  // Toast
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);
  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3800);
  }, []);

  const { confettiRef, burstConfetti } = useConfetti();
  const {
    isMusicPlaying,
    musicLabel,
    startMusic,
    toggleMusic,
    handleMusicUpload,
    setSilentDuck,
    ensureAudioCtx,
  } = useSnowmanAudio(showToast);

  useEffect(() => {
    const unsubscribe = wishService.subscribe(
      (liveWishes) => {
        setWishes(liveWishes);
      },
      () => {
        showToast('Mostrando deseos locales; revisa tu conexión a Firestore');
      }
    );
    return () => unsubscribe();
  }, [showToast]);

  const handleUnwrap = () => {
    startMusic();
    burstConfetti(85);
    setIntroLeaving(true);
    setTimeout(() => setIntroOpen(false), 720);
  };

  const openMonth = (index) => {
    setSelectedMonthIdx(index);
    setLightboxIdx(null);
    setOpenedMonths((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  };

  const handleCatClick = (catKey, event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const icons = CONFIG.cats[catKey].icons;
    const burst = Array.from({ length: 7 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      icon: icons[i % icons.length],
      left: rect.left + rect.width / 2 + (Math.random() - 0.5) * 40,
      top: rect.top + 6,
      dx: (Math.random() - 0.5) * 65,
    }));
    setFloatingHearts((prev) => [...prev, ...burst]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((item) => !burst.some((b) => b.id === item.id)));
    }, 1700);
    setCatModal(catKey);
  };

  const handleAddWish = (e) => {
    e.preventDefault();
    const trimmed = wishText.trim();
    if (!trimmed) return;
    const chosenAuthor = wishAuthor;
    const chosenColor = wishColor;
    setWishText('');
    setShootingStarActive(true);

    setTimeout(async () => {
      setShootingStarActive(false);
      const wishDraft = {
        text: trimmed,
        color: chosenColor,
        x: Math.random() < 0.5 ? Math.round(6 + Math.random() * 18) : Math.round(76 + Math.random() * 18),
        y: Math.round(10 + Math.random() * 62),
        author: chosenAuthor,
        date: 'Deseo 2027 ✨',
      };

      try {
        const result = await wishService.add(wishDraft, wishes);
        if (!result.synced) {
          setWishes(result.nextList);
        }
        setSelectedWish(result.item);
        burstConfetti(40);
        showToast(
          result.synced
            ? 'Tu deseo ya brilla en Firestore ✨'
            : 'Guardado en local (revisa Firebase) ✨'
        );
      } catch (err) {
        console.error(err);
        showToast('No se pudo guardar en Firebase, revisa las reglas de Firestore');
      }
    }, 850);
  };

  const handleDeleteWish = async (id) => {
    try {
      const result = await wishService.remove(id, wishes);
      if (!result.synced) {
        setWishes(result.nextList);
      }
      setSelectedWish((prev) => (prev?.id === id ? null : prev));
      showToast('Deseo eliminado ✨');
    } catch (err) {
      console.error(err);
      showToast('No se pudo eliminar en Firebase');
    }
  };

  const startTypewriter = useCallback(() => {
    clearTimeout(typewriterTimerRef.current);
    setTypedParagraphs(['']);
    setTypingDone(false);
    let pIdx = 0;
    let cIdx = 0;

    const tick = () => {
      const currentFull = LETTER_PARAGRAPHS[pIdx];
      if (cIdx < currentFull.length) {
        cIdx += 1;
        setTypedParagraphs((prev) => {
          const copy = [...prev];
          copy[pIdx] = currentFull.slice(0, cIdx);
          return copy;
        });
        const ch = currentFull[cIdx - 1];
        typewriterTimerRef.current = setTimeout(tick, ch === '.' || ch === ',' ? 85 : 22);
      } else if (pIdx < LETTER_PARAGRAPHS.length - 1) {
        pIdx += 1;
        cIdx = 0;
        setTypedParagraphs((prev) => [...prev, '']);
        typewriterTimerRef.current = setTimeout(tick, 280);
      } else {
        setTypingDone(true);
        burstConfetti(105);
      }
    };
    tick();
  }, [burstConfetti]);

  const showFullLetter = () => {
    clearTimeout(typewriterTimerRef.current);
    setTypedParagraphs([...LETTER_PARAGRAPHS]);
    setTypingDone(true);
    burstConfetti(85);
  };

  useEffect(() => {
    return () => {
      clearTimeout(typewriterTimerRef.current);
      clearTimeout(toastTimerRef.current);
    };
  }, []);

  const selectedMonth = selectedMonthIdx !== null ? MONTHS_DATA[selectedMonthIdx] : null;

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden text-[#faf5eb]">
      <AtmosphereBackground confettiRef={confettiRef} />

      {/* Corazones flotantes al tocar a Luna o Zoe */}
      {floatingHearts.map((h) => (
        <span
          key={h.id}
          className="fixed z-50 pointer-events-none text-xl"
          style={{ left: h.left, top: h.top, '--dx': `${h.dx}px`, animation: 'floatUp 1.65s ease-out forwards' }}
        >
          {h.icon}
        </span>
      ))}

      {/* Toast */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[65] max-w-[92vw] sm:max-w-md px-5 py-3 rounded-2xl glass-card border-[#f6c96e]/50 text-center">
          <p className="text-sm font-semibold text-[#fbe6ba]">{toastMsg}</p>
        </div>
      )}

      <IntroOverlay open={introOpen} leaving={introLeaving} onUnwrap={handleUnwrap} />

      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-32">
        {activeTab === 'arbol' && (
          <TreeAndWishesView
            openedMonths={openedMonths}
            onOpenMonth={openMonth}
            onOpenBell={() => setVoiceModalOpen(true)}
            onOpenStar={() => {
              burstConfetti(45);
              setStarModalOpen(true);
            }}
            onCatClick={handleCatClick}
            wishes={wishes}
            wishText={wishText}
            setWishText={setWishText}
            wishAuthor={wishAuthor}
            setWishAuthor={setWishAuthor}
            wishColor={wishColor}
            setWishColor={setWishColor}
            selectedWish={selectedWish}
            setSelectedWish={setSelectedWish}
            shootingStarActive={shootingStarActive}
            onAddWish={handleAddWish}
            onDeleteWish={handleDeleteWish}
          />
        )}

        {activeTab === 'sorpresa' && (
          <SurpriseScratchView
            scratchPercent={scratchPercent}
            setScratchPercent={setScratchPercent}
            scratchRevealed={scratchRevealed}
            setScratchRevealed={setScratchRevealed}
            scratchRevealedRef={scratchRevealedRef}
            burstConfetti={burstConfetti}
            showToast={showToast}
          />
        )}

        {activeTab === 'carta' && (
          <LetterView
            letterOpened={letterOpened}
            typedParagraphs={typedParagraphs}
            typingDone={typingDone}
            onOpenLetter={() => {
              setLetterOpened(true);
              startTypewriter();
            }}
            onShowFull={showFullLetter}
            onReplay={startTypewriter}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      <MusicPlayerWidget
        isMusicPlaying={isMusicPlaying}
        musicLabel={musicLabel}
        onToggle={toggleMusic}
        onUpload={handleMusicUpload}
      />

      <MonthGalleryModal
        selectedMonth={selectedMonth}
        selectedMonthIdx={selectedMonthIdx}
        customPhotos={customPhotos}
        onUploadPhoto={(id, url) => setCustomPhotos((prev) => ({ ...prev, [id]: url }))}
        lightboxIdx={lightboxIdx}
        setLightboxIdx={setLightboxIdx}
        onClose={() => {
          setSelectedMonthIdx(null);
          setLightboxIdx(null);
        }}
        onChangeMonth={openMonth}
      />

      <VoiceBellModal
        open={voiceModalOpen}
        onClose={() => setVoiceModalOpen(false)}
        setSilentDuck={setSilentDuck}
        ensureAudioCtx={ensureAudioCtx}
        showToast={showToast}
      />

      {/* Modal: Estrella secreta */}
      {starModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="glass-card relative w-full max-w-sm rounded-3xl p-7 text-center">
            <button
              type="button"
              onClick={() => setStarModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>
            <Star className="w-10 h-10 text-[#f6c96e] fill-[#f6c96e] mx-auto mb-3" />
            <h3 className="font-serif-title text-2xl text-[#faf5eb]">{CONFIG.starMessage.title}</h3>
            <p className="text-sm text-[#faf5eb]/85 mt-2 leading-relaxed">{CONFIG.starMessage.text}</p>
          </div>
        </div>
      )}

      {/* Modal: Luna y Zoe */}
      {catModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="glass-card relative w-full max-w-sm rounded-3xl p-7 text-center">
            <button
              type="button"
              onClick={() => setCatModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex justify-center mb-2">
              <TabbyCat collarColor={CONFIG.cats[catModal].collarColor} idSuffix={`modal-${catModal}`} className="w-24 h-auto" />
            </div>
            <span className={`inline-block px-3 py-0.5 rounded-full text-xs font-bold mb-2 ${CONFIG.cats[catModal].badgeClass}`}>
              {CONFIG.cats[catModal].badge}
            </span>
            <p className="text-sm text-[#faf5eb]/90 leading-relaxed mt-1">
              {CONFIG.cats[catModal].message}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}