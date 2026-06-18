import { SiteTheme } from '../types';
import { Sparkles, Star, Shield, Heart } from 'lucide-react';

interface Character {
  name: string;
  house: 'Gryffindor' | 'Slytherin' | 'Ravenclaw' | 'Hufflepuff' | 'None';
  role: string;
  wand: string;
  patronus: string;
  bio: string;
  crestEmoji: string;
  accentHex: string;
}

const CHARACTERS: Character[] = [
  {
    name: 'Harry Potter',
    house: 'Gryffindor',
    role: 'The Boy Who Lived',
    wand: 'Holly, 11", phoenix feather core',
    patronus: 'Stag',
    bio: 'An orphaned wizard who discovers his heritage on his eleventh birthday, enrolling at Hogwarts and fighting Lord Voldemort to protect the magical universe.',
    crestEmoji: '🦁',
    accentHex: '#f59e0b'
  },
  {
    name: 'Hermione Granger',
    house: 'Gryffindor',
    role: 'Minister for Magic',
    wand: 'Vine, 10¾", dragon heartstring core',
    patronus: 'Otter',
    bio: 'One of Harry Potter\'s closest companions, acclaimed for her supreme intellect, encyclopedic knowledge, and unwavering moral compass during wizarding crises.',
    crestEmoji: '📚',
    accentHex: '#a5b4fc'
  },
  {
    name: 'Severus Snape',
    house: 'Slytherin',
    role: 'Potions Master & Headmaster',
    wand: 'Unknown composition, 13½"',
    patronus: 'Doe',
    bio: 'A highly skilled wizard whose true loyalties remained a guarded secret. Snape served as a double agent between the Death Eaters and Albus Dumbledore.',
    crestEmoji: '🧪',
    accentHex: '#10b981'
  },
  {
    name: 'Luna Lovegood',
    house: 'Ravenclaw',
    role: 'Magizoologist',
    wand: 'Unknown second wand composition',
    patronus: 'Hare',
    bio: 'A uniquely eccentric witch famed for her open-minded beliefs and her ability to spot truth where others only see bizarre oddities.',
    crestEmoji: '🦅',
    accentHex: '#60a5fa'
  }
];

interface CharacterBiosProps {
  currentTheme: SiteTheme;
}

export default function CharacterBios({ currentTheme }: CharacterBiosProps) {
  return (
    <div className="space-y-6">
      <div className={`p-6 rounded-2xl border ${currentTheme.cardClass} transition-all duration-300`}>
        <h3 className={`text-xl font-bold mb-2 flex items-center gap-2 ${currentTheme.textPrimary}`}>
          <Star className="w-5 h-5 text-amber-500 animate-spin" style={{ animationDuration: '8s' }} />
          <span>Fandom Character Bios Preview</span>
        </h3>
        <p className={`text-sm ${currentTheme.textSecondary} leading-relaxed`}>
          See how your selected site theme styles key details, badges, and grids for biographies. Switching themes above will instantly re-skin this roster from academic parchment to majestic house tones!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CHARACTERS.map((char) => (
          <div
            key={char.name}
            className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between hover:translate-y-[-2px] relative overflow-hidden ${currentTheme.cardClass}`}
          >
            {/* Top row */}
            <div>
              <div className="flex justify-between items-start gap-2 mb-3">
                <div>
                  <h4 className={`text-lg font-bold flex items-center gap-2 ${currentTheme.textPrimary}`}>
                    <span>{char.name}</span>
                    <span className="text-sm opacity-80 font-mono">({char.crestEmoji})</span>
                  </h4>
                  <span className="text-xs font-mono uppercase opacity-70 tracking-wider">
                    {char.role}
                  </span>
                </div>
                <span className="text-[10px] uppercase font-bold px-2.5 py-1 rounded bg-black/5 dark:bg-white/10">
                  {char.house}
                </span>
              </div>

              <p className={`text-xs ${currentTheme.textSecondary} leading-relaxed mb-4`}>
                {char.bio}
              </p>
            </div>

            {/* Magic specs */}
            <div className="mt-auto pt-3 border-t border-black/5 dark:border-white/5 grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="block font-mono uppercase opacity-50 tracking-wider">Wand Config:</span>
                <span className="font-semibold opacity-90">{char.wand}</span>
              </div>
              <div>
                <span className="block font-mono uppercase opacity-50 tracking-wider">Patronus Charm:</span>
                <span className="font-semibold text-sky-400 dark:text-sky-300">{char.patronus}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
