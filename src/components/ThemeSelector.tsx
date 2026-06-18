import { THEMES } from '../data/themes';
import { SiteTheme, ThemeId } from '../types';
import { Sparkles, Palette, Check, HelpCircle, BookOpen } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: SiteTheme;
  onThemeSelect: (themeId: ThemeId) => void;
}

export default function ThemeSelector({ currentTheme, onThemeSelect }: ThemeSelectorProps) {
  return (
    <div className={`p-6 rounded-2xl border ${currentTheme.cardClass} transition-all duration-300`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-lg font-semibold flex items-center gap-2 ${currentTheme.textPrimary}`}>
          <Palette className="w-5 h-5 opacity-80" />
          <span>Interactive Site Design Studio</span>
        </h3>
        <span className="text-xs font-mono uppercase px-2 py-1 rounded bg-black/10 dark:bg-white/10 opacity-70">
          Theme Lab
        </span>
      </div>

      <p className={`text-sm mb-6 ${currentTheme.textSecondary} leading-relaxed`}>
        We prepared <strong className="font-semibold">four distinct thematic designs</strong> based on the Hogwarts Houses and scholarly archives to help narrow down what visual vibe you prefer. Try clicking them to recast the entire application typography, spacing, and styling in real-time!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {THEMES.map((theme) => {
          const isActive = theme.id === currentTheme.id;
          return (
            <button
              key={theme.id}
              onClick={() => onThemeSelect(theme.id)}
              className={`p-4 rounded-xl text-left border transition-all duration-300 relative overflow-hidden group ${
                isActive
                  ? 'border-2 scale-[1.02] ring-2 ring-offset-2 ring-amber-500/50'
                  : 'border-slate-200/50 hover:border-slate-300 hover:scale-[1.01]'
              } ${theme.cardClass}`}
              style={{ contentVisibility: 'auto' }}
            >
              <div className="flex justify-between items-start">
                <span className="text-2xl mb-2 block">{theme.houseCrest}</span>
                {isActive && (
                  <span className="absolute top-3 right-3 p-1 rounded-full bg-amber-500 text-white shadow-sm">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </div>
              
              <h4 className={`font-bold text-sm ${theme.textPrimary} group-hover:underline mt-1`}>
                {theme.name.split(' (')[0]}
              </h4>
              <p className={`text-xs mt-1 ${theme.textSecondary} line-clamp-3 leading-snug`}>
                {theme.description}
              </p>

              {/* Specs label */}
              <div className="mt-3 pt-2 border-t border-black/5 dark:border-white/5 flex flex-wrap gap-1">
                <span className="text-[10px] uppercase font-mono bg-black/5 dark:bg-white/5 px-1.5 py-0.5 rounded">
                  {theme.id === 'parchment' ? 'Serif Scholar' : 'Modern Sans'}
                </span>
                <span className="text-[10px] uppercase font-mono bg-[#f59e0b]/10 text-amber-600 dark:text-amber-400 px-1.5 py-0.5 rounded">
                  {theme.id === 'slytherin' || theme.id === 'gryffindor' || theme.id === 'ravenclaw' ? 'Chamber Glow' : 'Flat Print'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className={`mt-5 p-3 rounded-lg bg-black/5 text-xs flex items-center gap-2 ${currentTheme.textSecondary}`}>
        <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0 animate-pulse" />
        <span>
          <strong>Pro-Tip:</strong> Pay attention to the rounded buttons, fine lined borders, fonts, and dark vs. light contrasts when choosing your favorite design aesthetic!
        </span>
      </div>
    </div>
  );
}
