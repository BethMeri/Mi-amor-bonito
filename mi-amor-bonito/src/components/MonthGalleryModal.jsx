import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';

export default function MonthGalleryModal({
  selectedMonth,
  selectedMonthIdx,
  customPhotos,
  onUploadPhoto,
  lightboxIdx,
  setLightboxIdx,
  onClose,
  onChangeMonth,
}) {
  const totalPhotos = selectedMonth?.photos?.length || 4;

  useEffect(() => {
    if (!selectedMonth) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) setLightboxIdx(null);
        else onClose();
      } else if (lightboxIdx !== null) {
        if (e.key === 'ArrowRight') setLightboxIdx((lightboxIdx + 1) % totalPhotos);
        if (e.key === 'ArrowLeft') setLightboxIdx((lightboxIdx - 1 + totalPhotos) % totalPhotos);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMonth, lightboxIdx, setLightboxIdx, onClose, totalPhotos]);

  if (!selectedMonth) return null;

  const getSrc = (photo) => customPhotos[photo.id] || photo.src || '';
  const activePhoto = lightboxIdx !== null ? selectedMonth.photos[lightboxIdx] : null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
        <div className="glass-card relative w-full max-w-5xl rounded-3xl p-5 sm:p-8 max-h-[90vh] overflow-y-auto">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center z-10"
            aria-label="Cerrar galería"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Izquierda: 4 Polaroids juntas (2×2) */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-4">
              {selectedMonth.photos.map((ph, idx) => {
                const src = getSrc(ph);
                return (
                  <div
                    key={ph.id}
                    className={`bg-[#faf6ee] text-[#23201b] p-2 pb-2.5 sm:p-2.5 sm:pb-3 rounded-lg shadow-xl transition-transform hover:scale-[1.03] ${
                      idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="block w-full aspect-square rounded-sm overflow-hidden relative focus:outline-none"
                    >
                      {src ? (
                        <img src={src} alt={ph.caption} className="w-full h-full object-cover" />
                      ) : (
                        <div
                          className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
                          style={{ background: `linear-gradient(135deg, ${ph.grad[0]}, ${ph.grad[1]})` }}
                        >
                          <Heart className="w-6 h-6 sm:w-7 sm:h-7 text-[#faf5eb]/90 fill-[#faf5eb]/80 mb-1.5" />
                          <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#f6c96e]">
                            {selectedMonth.short.toUpperCase()} · {idx + 1}/{totalPhotos}
                          </span>
                        </div>
                      )}
                    </button>
                    <div className="mt-2 flex items-center justify-between gap-1.5">
                      <p className="font-script-cap text-base sm:text-lg leading-none truncate">{ph.caption}</p>
                      <label className="shrink-0 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#071024]/10 hover:bg-[#071024]/20 cursor-pointer">
                        Foto
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) onUploadPhoto(ph.id, URL.createObjectURL(f));
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Derecha: Texto romántico del mes */}
            <div className="lg:col-span-5 flex flex-col justify-center text-left lg:pl-2">
              <span className="inline-block self-start px-3 py-1 rounded-full bg-[#f6c96e]/15 border border-[#f6c96e]/35 text-[#f6c96e] text-xs font-bold mb-3">
                {selectedMonth.full}
              </span>
              <h3 className="font-serif-title text-3xl sm:text-4xl text-[#faf5eb] leading-tight">
                {selectedMonth.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#faf5eb]/85">
                {selectedMonth.story}
              </p>
              <div className="mt-5 pt-4 border-t border-[#f6c96e]/20 flex items-center justify-between text-xs text-[#fbe6ba]/75">
                <span>Toca una foto para verla más de cerca :3✨</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onChangeMonth((selectedMonthIdx - 1 + 12) % 12)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold"
            >
              <ChevronLeft className="w-4 h-4" /> Mes anterior
            </button>
            <button
              type="button"
              onClick={() => onChangeMonth((selectedMonthIdx + 1) % 12)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#f6c96e]/20 hover:bg-[#f6c96e]/30 border border-[#f6c96e]/40 text-[#fbe6ba] text-xs font-bold"
            >
              Siguiente mes <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox en pantalla completa */}
      {activePhoto && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
            aria-label="Cerrar visor"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => setLightboxIdx((lightboxIdx - 1 + totalPhotos) % totalPhotos)}
            className="absolute left-3 sm:left-8 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-lg w-full bg-[#faf6ee] text-[#23201b] p-3 pb-5 rounded-xl shadow-2xl text-center">
            {getSrc(activePhoto) ? (
              <img
                src={getSrc(activePhoto)}
                alt={activePhoto.caption}
                className="w-full max-h-[65vh] object-contain rounded"
              />
            ) : (
              <div
                className="w-full aspect-square rounded flex flex-col items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${activePhoto.grad[0]}, ${activePhoto.grad[1]})`,
                }}
              >
                <Heart className="w-14 h-14 text-[#faf5eb] fill-[#faf5eb]/90 mb-3" />
                <span className="text-sm font-bold tracking-widest text-[#f6c96e]">
                  {selectedMonth.full.toUpperCase()} · {lightboxIdx + 1} / {totalPhotos}
                </span>
              </div>
            )}
            <p className="font-script-cap text-3xl mt-3">
              {activePhoto.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % totalPhotos)}
            className="absolute right-3 sm:right-8 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center"
            aria-label="Siguiente foto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </>
  );
}