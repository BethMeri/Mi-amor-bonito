import { Gift, Mail, Trees } from 'lucide-react';

const NAV_ITEMS = [
  { key: 'arbol', label: 'Arbolito y deseos :3', shortLabel: 'Árbol', icon: Trees },
  { key: 'sorpresa', label: 'Sorpresita ugu', shortLabel: 'Sorpresa', icon: Gift },
  { key: 'carta', label: 'Cartita uwu', shortLabel: 'Carta', icon: Mail },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 glass-card rounded-full px-2 py-1.5 flex items-center gap-1 sm:gap-2 border-[#f6c96e]/35"
      aria-label="Navegación principal"
    >
      {NAV_ITEMS.map(({ key, label, shortLabel, icon: Icon }) => {
        const active = activeTab === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelectTab(key)}
            className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              active
                ? 'bg-[#f6c96e] text-[#071024] shadow-[0_0_18px_rgba(246,201,110,0.45)]'
                : 'text-[#faf5eb]/80 hover:text-[#faf5eb] hover:bg-white/10'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="sm:hidden">{shortLabel}</span>
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
