import React, { useState, useTransition } from 'react';
import { Spell, SiteTheme } from '../types';
import { SPELLS_DATA } from '../data/spells';
import { Search, Eye, Sparkles, Volume2, ShieldCheck, Flame, Wand2, Hammer, HeartPulse, Moon } from 'lucide-react';
import { magicAudio } from '../utils/audio';

interface SpellListProps {
  currentTheme: SiteTheme;
  onSelectSpellForCasting: (spell: Spell) => void;
  selectedSpellId: string | null;
  onSelectSpell: (spell: Spell) => void;
}

export default function SpellList({
  currentTheme,
  onSelectSpellForCasting,
  selectedSpellId,
  onSelectSpell,
}: SpellListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [isPending, startTransition] = useTransition();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const types = ['All', 'Charm', 'Transfiguration', 'Defense Against the Dark Arts', 'Healing', 'Curse'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Advanced'];

  const filteredSpells = SPELLS_DATA.filter((spell) => {
    const matchesSearch =
      spell.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spell.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spell.effect.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || spell.type === selectedType;
    const matchesDifficulty = selectedDifficulty === 'All' || spell.difficulty === selectedDifficulty;
    return matchesSearch && matchesType && matchesDifficulty;
  });

  const getSpellIcon = (type: string) => {
    switch (type) {
      case 'Charm':
        return <Sparkles className="w-4 h-4 text-amber-500" />;
      case 'Transfiguration':
        return <Hammer className="w-4 h-4 text-emerald-500" />;
      case 'Defense Against the Dark Arts':
        return <ShieldCheck className="w-4 h-4 text-sky-500" />;
      case 'Healing':
        return <HeartPulse className="w-4 h-4 text-red-500" />;
      case 'Curse':
      case 'Dark Arts':
        return <Flame className="w-4 h-4 text-purple-600 animate-pulse" />;
      default:
        return <Wand2 className="w-4 h-4 text-gray-400" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Hard':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'Advanced':
        return 'bg-red-500/10 text-red-500 border-red-500/20 animate-pulse';
      default:
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Search, filters, list */}
      <div className="lg:col-span-2 space-y-6">
        <div className={`p-6 rounded-2xl border ${currentTheme.cardClass} transition-all duration-300`}>
          <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${currentTheme.textPrimary}`}>
            <Wand2 className="w-5 h-5 opacity-90" />
            <span>Spells Library ({filteredSpells.length})</span>
          </h3>

          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none opacity-60">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                placeholder="Search magic (e.g., Alohomora, light, shield...)"
                value={searchQuery}
                onChange={handleSearchChange}
                className={`w-full pl-10 pr-4 py-3 rounded-xl border bg-black/5 dark:bg-white/5 outline-none focus:ring-2 transition-all ${currentTheme.borderClass} ${currentTheme.accentGlow}`}
              />
            </div>

            {/* Type filters */}
            <div>
              <span className="text-xs font-mono uppercase tracking-wider block mb-2 opacity-75">
                Spell Category:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {types.map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      startTransition(() => {
                        setSelectedType(t);
                      });
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${
                      selectedType === t
                        ? currentTheme.accentClass
                        : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty filters */}
            <div>
              <span className="text-xs font-mono uppercase tracking-wider block mb-2 opacity-75">
                Casting Level:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {difficulties.map((diff) => (
                  <button
                    key={diff}
                    onClick={() => {
                      startTransition(() => {
                        setSelectedDifficulty(diff);
                      });
                    }}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg cursor-pointer transition-all ${
                      selectedDifficulty === diff
                        ? currentTheme.accentClass
                        : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Spell Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSpells.map((spell) => {
            const isSelected = selectedSpellId === spell.id;
            return (
              <div
                key={spell.id}
                onClick={() => onSelectSpell(spell)}
                className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? `ring-2 ring-amber-500 scale-[1.01] ${currentTheme.cardClass}`
                    : `hover:scale-[1.01] ${currentTheme.cardClass}`
                }`}
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-black/5 dark:bg-white/5">
                        {getSpellIcon(spell.type)}
                      </span>
                      <h4 className={`text-lg font-bold ${currentTheme.textPrimary}`}>
                        {spell.name}
                      </h4>
                    </div>
                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${getDifficultyColor(spell.difficulty)}`}>
                      {spell.difficulty}
                    </span>
                  </div>

                  <p className="text-sm italic opacity-85 mb-3 font-mono">
                    "{spell.pronunciation}"
                  </p>

                  <p className={`text-xs ${currentTheme.textSecondary} line-clamp-2 leading-relaxed mb-4`}>
                    {spell.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-black/5 dark:border-white/5">
                  <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">
                    {spell.type}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        magicAudio.speakSpell(spell.name);
                      }}
                      className="p-1.5 rounded bg-black/5 dark:bg-white/5 hover:bg-amber-500/20 text-amber-500 hover:text-amber-600 transition-colors"
                      title="Listen Pronunciation"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs text-amber-500 flex items-center gap-1 font-medium group">
                      <span>View Lore</span>
                      <Eye className="w-3.5 h-3.5 opacity-80" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredSpells.length === 0 && (
            <div className={`col-span-full p-12 text-center rounded-2xl border ${currentTheme.cardClass} opacity-80`}>
              <Wand2 className="w-12 h-12 stroke-[1.5] mx-auto text-amber-500/50 mb-3 animate-bounce" />
              <p className="text-base font-serif font-bold">No magical matching spells found</p>
              <p className={`text-xs ${currentTheme.textSecondary} mt-1`}>
                Try looking for general charms, or check another difficulty level!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Selected Spell Details Master-Panel */}
      <div className="lg:col-span-1">
        {SPELLS_DATA.find((s) => s.id === selectedSpellId) ? (
          (() => {
            const spell = SPELLS_DATA.find((s) => s.id === selectedSpellId)!;
            return (
              <div className={`p-6 rounded-2xl border sticky top-6 ${currentTheme.cardClass} transition-all duration-300 shadow-xl overflow-hidden`}>
                {/* Background flare glow */}
                <div
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-15"
                  style={{ backgroundColor: spell.sparkleColor }}
                />

                <div className="flex items-center justify-between mb-4 border-b pb-3 border-black/5 dark:border-white/5">
                  <div className="flex flex-col">
                    <span className="text-xs tracking-wider opacity-60 font-mono uppercase">Selected Spell</span>
                    <h3 className={`text-2xl font-black ${currentTheme.textPrimary}`}>
                      {spell.name}
                    </h3>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold tracking-wider border ${getDifficultyColor(spell.difficulty)}`}>
                    {spell.difficulty}
                  </span>
                </div>

                <div className="space-y-4 text-sm leading-relaxed">
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider opacity-60 mb-1">
                      Incantation & Pronunciation
                    </h5>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-serif italic font-bold">"{spell.pronunciation}"</span>
                      <button
                        onClick={() => magicAudio.speakSpell(spell.name)}
                        className="p-1 px-2 rounded-lg bg-black/5 dark:bg-white/5 hover:bg-amber-500/20 text-amber-500 text-xs flex items-center gap-1 transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Say</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider opacity-60 mb-1">
                      Magical Category
                    </h5>
                    <div className="flex items-center gap-2">
                      {getSpellIcon(spell.type)}
                      <span className="font-semibold">{spell.type}</span>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider opacity-60 mb-1">
                      Primary Description & Action
                    </h5>
                    <p className={`${currentTheme.textSecondary}`}>
                      {spell.description}
                    </p>
                  </div>

                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider opacity-60 mb-1">
                      Visible Magic Force
                    </h5>
                    <p className={`p-2.5 rounded-lg bg-black/10 dark:bg-white/5 border-l-2 text-xs flex items-start gap-2 ${currentTheme.textSecondary}`} style={{ borderLeftColor: spell.sparkleColor }}>
                      <span className="inline-block mt-0.5" style={{ color: spell.sparkleColor }}>✦</span>
                      <span>{spell.effect}</span>
                    </p>
                  </div>

                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider opacity-60 mb-1">
                      Wand Gesture Pathway
                    </h5>
                    <p className="text-xs text-amber-500/95 font-medium flex items-center gap-1.5">
                      <Wand2 className="w-4 h-4" />
                      <span>{spell.wandMovement}</span>
                    </p>
                  </div>

                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider opacity-60 mb-1">
                      Archival History & Origins
                    </h5>
                    <p className={`text-xs italic leading-relaxed ${currentTheme.textSecondary} bg-black/5 dark:bg-white/5 p-3 rounded-lg border border-dashed border-black/10 dark:border-white/10`}>
                      {spell.history}
                    </p>
                  </div>

                  {/* Load to Cast Playground button */}
                  <button
                    onClick={() => onSelectSpellForCasting(spell)}
                    className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold cursor-pointer transition-transform duration-300 active:scale-95 ${currentTheme.buttonClass}`}
                  >
                    <Wand2 className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
                    <span>Test Wand Casting Practice</span>
                  </button>
                </div>
              </div>
            );
          })()
        ) : (
          <div className={`p-8 text-center rounded-2xl border border-dashed ${currentTheme.cardClass} opacity-80 sticky top-6`}>
            <Sparkles className="w-10 h-10 mx-auto text-amber-500/40 mb-3" />
            <h4 className={`font-serif font-bold ${currentTheme.textPrimary}`}>Select a Magical Spell</h4>
            <p className={`text-xs ${currentTheme.textSecondary} mt-2 leading-relaxed`}>
              Click any spell card in the grimoire to pull up its incantation guides, ancient historical lore, custom difficulty profiles, and wand movement gestures!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
