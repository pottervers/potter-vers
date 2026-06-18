import { useState } from 'react';
import { SiteTheme, ThemeId } from '../types';
import { Sparkles, HelpCircle, RefreshCw, Star, Shield, HelpCircle as HelpIcon } from 'lucide-react';
import { magicAudio } from '../utils/audio';

interface SortingHatQuizProps {
  currentTheme: SiteTheme;
  onThemeSelect: (themeId: ThemeId) => void;
}

interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    points: { gryffindor: number; slytherin: number; ravenclaw: number; hufflepuff: number };
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Which legendary Hogwarts artifact speaks directly to your spirit?',
    options: [
      { text: 'The Sword of Gryffindor (Courage & Chivalry)', points: { gryffindor: 3, slytherin: 0, ravenclaw: 1, hufflepuff: 0 } },
      { text: 'The Salazar Slytherin Locket (Ambition & Resourcefulness)', points: { gryffindor: 0, slytherin: 3, ravenclaw: 0, hufflepuff: 1 } },
      { text: 'Rowena Ravenclaw Diadem (Wisdom & Knowledge)', points: { gryffindor: 1, slytherin: 0, ravenclaw: 3, hufflepuff: 0 } },
      { text: 'Helga Hufflepuff Cup (Loyalty & Trustwordy)', points: { gryffindor: 0, slytherin: 1, ravenclaw: 0, hufflepuff: 3 } }
    ]
  },
  {
    id: 2,
    text: 'A dark magical anomaly threatens your companion. What is your reaction?',
    options: [
      { text: 'Charge forward to deflect the incoming spell with a red Shield Charm', points: { gryffindor: 3, slytherin: 0, ravenclaw: 1, hufflepuff: 0 } },
      { text: 'Wait secretly in the shadow to surprise the adversary from behind', points: { gryffindor: 0, slytherin: 3, ravenclaw: 0, hufflepuff: 1 } },
      { text: 'Consult your grimoires to devise a systematic mathematical counter-spell', points: { gryffindor: 0, slytherin: 1, ravenclaw: 3, hufflepuff: 0 } },
      { text: 'Pull your friend behind safety lines and heal their immediate scratches', points: { gryffindor: 1, slytherin: 0, ravenclaw: 0, hufflepuff: 3 } }
    ]
  },
  {
    id: 3,
    text: 'Which environment best describes your perfect weekend afternoon?',
    options: [
      { text: 'Soaring through Quidditch stadium clouds chasing the Golden Snitch', points: { gryffindor: 3, slytherin: 1, ravenclaw: 0, hufflepuff: 0 } },
      { text: 'Formulating complex metallic potions within deep dungeons', points: { gryffindor: 0, slytherin: 3, ravenclaw: 1, hufflepuff: 0 } },
      { text: 'Studying forgotten astronomy star signs near the tallest tower', points: { gryffindor: 1, slytherin: 0, ravenclaw: 3, hufflepuff: 0 } },
      { text: 'Tending to baby Mandrakes in the warm, cozy greenhouses', points: { gryffindor: 0, slytherin: 0, ravenclaw: 1, hufflepuff: 3 } }
    ]
  }
];

export default function SortingHatQuiz({ currentTheme, onThemeSelect }: SortingHatQuizProps) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [scores, setScores] = useState({ gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 });
  const [sortedHouse, setSortedHouse] = useState<string | null>(null);

  const handleAnswerSelect = (points: { gryffindor: number; slytherin: number; ravenclaw: number; hufflepuff: number }) => {
    // Add up points
    const newScores = {
      gryffindor: scores.gryffindor + points.gryffindor,
      slytherin: scores.slytherin + points.slytherin,
      ravenclaw: scores.ravenclaw + points.ravenclaw,
      hufflepuff: scores.hufflepuff + points.hufflepuff,
    };
    setScores(newScores);

    if (currentQuestionIdx < QUESTIONS.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      // Find house with maximum score
      let maxHouse = 'gryffindor';
      let maxScore = -1;

      Object.entries(newScores).forEach(([house, score]) => {
        if (score > maxScore) {
          maxScore = score;
          maxHouse = house;
        }
      });

      // Capitalize first letter helper
      const capitalized = maxHouse.charAt(0).toUpperCase() + maxHouse.slice(1);
      setSortedHouse(capitalized);

      // Speak loudly and play wizardly chimes
      magicAudio.speakSpell(`Sorting Hat decrees: You are sorted into ${capitalized}!`);
      magicAudio.playPatronum();
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setScores({ gryffindor: 0, slytherin: 0, ravenclaw: 0, hufflepuff: 0 });
    setSortedHouse(null);
  };

  const getHouseGreeting = (house: string) => {
    switch (house) {
      case 'Gryffindor':
        return 'Where dwell the brave at heart! Their daring, nerve, and chivalry set Gryffindors apart.';
      case 'Slytherin':
        return 'Slytherin will help you on the way to greatness! These cunning folk use any means to achieve their ends.';
      case 'Ravenclaw':
        return 'Where those of wit and learning, will always find their kind. Intelligent, scholarly, and quick-witted.';
      default:
        return 'Where they are just and loyal, patient, and true. Hufflepuffs are unafraid of toil and deeply reliable.';
    }
  };

  return (
    <div className={`p-6 rounded-2xl border ${currentTheme.cardClass} transition-all duration-300`}>
      <div className="flex items-center justify-between mb-4 border-b pb-3 border-black/5 dark:border-white/5">
        <h3 className={`text-xl font-bold flex items-center gap-2 ${currentTheme.textPrimary}`}>
          <span>🧙‍♂️</span>
          <span>The Interactive Sorting Hat Quiz</span>
        </h3>
        <span className="text-xs font-mono bg-amber-500/15 text-amber-500 px-2 py-0.5 rounded font-bold uppercase">
          Hat Ceremony
        </span>
      </div>

      {!sortedHouse ? (
        <div className="space-y-6">
          {/* Progress bar */}
          <div className="w-full bg-black/10 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full transition-all duration-300"
              style={{ width: `${((currentQuestionIdx + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>

          <div className="py-2">
            <span className="text-xs font-mono opacity-60">Question {currentQuestionIdx + 1} of {QUESTIONS.length}</span>
            <h4 className={`text-lg font-serif font-black mt-1 leading-snug ${currentTheme.textPrimary}`}>
              {QUESTIONS[currentQuestionIdx].text}
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {QUESTIONS[currentQuestionIdx].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswerSelect(opt.points)}
                className={`w-full p-4 text-left text-sm rounded-xl border border-black/10 dark:border-white/10 hover:border-amber-500/50 bg-black/5 dark:bg-white/5 hover:bg-amber-500/5 dark:hover:bg-amber-500/5 hover:-translate-y-0.5 transition-all text-slate-800 dark:text-slate-200`}
                style={{ contentVisibility: 'auto' }}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-6 space-y-4">
          <div className="w-20 h-20 text-5xl bg-amber-500/20 rounded-full flex items-center justify-center mx-auto animate-pulse">
            🧙‍♂️
          </div>

          <div>
            <span className="text-xs font-mono tracking-wider text-amber-400 uppercase font-black">
              The Sorcery Verdict
            </span>
            <h4 className={`text-3xl font-black font-serif mt-1 ${currentTheme.textPrimary}`}>
              You are sorted in: <span className="text-amber-500 underline decoration-wavy">{sortedHouse}!</span>
            </h4>
          </div>

          <p className={`text-xs max-w-md mx-auto italic leading-relaxed ${currentTheme.textSecondary}`}>
            "{getHouseGreeting(sortedHouse)}"
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            {sortedHouse !== 'Hufflepuff' && (
              <button
                onClick={() => {
                  onThemeSelect(sortedHouse.toLowerCase() as ThemeId);
                }}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 ${currentTheme.buttonClass}`}
              >
                Apply the {sortedHouse} Design Theme!
              </button>
            )}
            <button
              onClick={resetQuiz}
              className="px-4 py-2.5 bg-black/10 dark:bg-white/10 hover:bg-black/15 text-xs font-medium rounded-xl flex items-center justify-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Sorting Ceremony</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
