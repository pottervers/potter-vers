import { useState } from 'react';
import { THEMES } from './data/themes';
import { SPELLS_DATA } from './data/spells';
import { Spell, ThemeId, SiteTheme } from './types';
import ThemeSelector from './components/ThemeSelector';
import SpellList from './components/SpellList';
import CastingChamber from './components/CastingChamber';
import SortingHatQuiz from './components/SortingHatQuiz';
import CharacterBios from './components/CharacterBios';
import { Sparkles, Wand2, BookOpen, Star, HelpCircle, GraduationCap } from 'lucide-react';

export default function App() {
  const [currentThemeId, setCurrentThemeId] = useState<ThemeId>('immersive');
  const [selectedSpell, setSelectedSpell] = useState<Spell | null>(SPELLS_DATA[0]);
  const [activeTab, setActiveTab] = useState<'spells' | 'casting' | 'sorting' | 'bios'>('spells');

  const currentTheme = THEMES.find((t) => t.id === currentThemeId) || THEMES[0];

  const handleThemeChange = (id: ThemeId) => {
    setCurrentThemeId(id);
  };

  const handleSelectSpell = (spell: Spell) => {
    setSelectedSpell(spell);
  };

  const handleSelectSpellForCasting = (spell: Spell) => {
    setSelectedSpell(spell);
    setActiveTab('casting');
  };

  return (
    <div className={`min-h-screen py-10 px-4 md:px-10 transition-colors duration-500 parchment-glow relative overflow-x-hidden ${currentTheme.bgClass} ${currentTheme.fontBody}`}>
      {/* Absolute celestial dotted overlay from the Immersive UI design */}
      {currentThemeId === 'immersive' && (
        <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'radial-gradient(#d4af37 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
      )}
      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Immersive Fandom Header */}
        <header className="relative text-center space-y-4 max-w-3xl mx-auto">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none text-9xl">
            🔮
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-xs font-mono tracking-widest uppercase animate-magical-float">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Interactive Potterverse Site Guide</span>
          </div>

          <h1 className={`text-4xl md:text-6xl font-black ${currentTheme.fontHeading} ${currentTheme.textPrimary} tracking-tight`}>
            Ollivander's Spells Grimoire
          </h1>

          <p className={`text-base md:text-lg leading-relaxed ${currentTheme.textSecondary}`}>
            Welcome, Wizard! We are focusing on spells to start. To help you <span className="font-semibold text-amber-500">narrow down what design you want</span> for the final fan site, choose layout presets below to watch the entire page visual identity morph live!
          </p>
        </header>

        {/* Live Design Studio Customizer */}
        <section aria-label="Design Selector Panel">
          <ThemeSelector currentTheme={currentTheme} onThemeSelect={handleThemeChange} />
        </section>

        {/* Dynamic Fandom Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 border-b border-black/10 dark:border-white/15 pb-4">
          <button
            onClick={() => setActiveTab('spells')}
            className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'spells'
                ? currentTheme.accentClass
                : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Spells library</span>
          </button>

          <button
            onClick={() => setActiveTab('casting')}
            className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'casting'
                ? currentTheme.accentClass
                : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'
            }`}
          >
            <Wand2 className="w-4 h-4" />
            <span>2. Wand Casting Playground</span>
          </button>

          <button
            onClick={() => setActiveTab('sorting')}
            className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'sorting'
                ? currentTheme.accentClass
                : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'
            }`}
          >
            <span>🧙‍♂️</span>
            <span>3. Sorting Hat quiz</span>
          </button>

          <button
            onClick={() => setActiveTab('bios')}
            className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer transition-all ${
              activeTab === 'bios'
                ? currentTheme.accentClass
                : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>4. Character Bios Preview</span>
          </button>
        </div>

        {/* Dynamic Tab Panel Content */}
        <main className="transition-all duration-300">
          {activeTab === 'spells' && (
            <SpellList
              currentTheme={currentTheme}
              onSelectSpellForCasting={handleSelectSpellForCasting}
              selectedSpellId={selectedSpell ? selectedSpell.id : null}
              onSelectSpell={handleSelectSpell}
            />
          )}

          {activeTab === 'casting' && (
            <div className="max-w-4xl mx-auto space-y-4">
              <CastingChamber
                currentTheme={currentTheme}
                selectedSpell={selectedSpell}
                onSelectSpell={handleSelectSpell}
              />
            </div>
          )}

          {activeTab === 'sorting' && (
            <div className="max-w-2xl mx-auto">
              <SortingHatQuiz currentTheme={currentTheme} onThemeSelect={handleThemeChange} />
            </div>
          )}

          {activeTab === 'bios' && (
            <CharacterBios currentTheme={currentTheme} />
          )}
        </main>

        {/* Archival Custom Footer */}
        <footer className="text-center pt-8 border-t border-black/10 dark:border-white/10 opacity-70">
          <p className="text-xs font-mono">
            Harry Potter Spells Fandom Prototype — Made with Pure Synthetic Conjurations 🌟
          </p>
          <p className="text-[10px] opacity-60 mt-1 uppercase tracking-wider">
            Current Vesper Hour: 2026 UTC
          </p>
        </footer>
      </div>
    </div>
  );
}
