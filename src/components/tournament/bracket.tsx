'use client';

import { MatchupCard, type Match } from '@/components/tournament/matchup-card';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface BracketProps {
  matches: Match[];
  onUpdateScore: (matchId: number, score1: number, score2: number) => void;
}

export function Bracket({ matches, onUpdateScore }: BracketProps) {
  const upperBracket = matches.filter((m) => m.bracket === 'upper');
  const lowerBracket = matches.filter((m) => m.bracket === 'lower');
  const grandFinal = matches.find((m) => m.bracket === 'grand');

  const ubSemi1 = upperBracket.find(m => m.id === 1);
  const ubSemi2 = upperBracket.find(m => m.id === 2);
  const ubFinal = upperBracket.find(m => m.id === 5);

  const lbRound1 = lowerBracket.find(m => m.id === 3);
  const lbFinal = lowerBracket.find(m => m.id === 4);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <div className="space-y-16">
          {/* Upper Bracket */}
          <div>
            <h2 className="text-3xl font-bold text-center text-primary tracking-tight mb-8">Upper Bracket</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4 items-center">
              <div className="space-y-8">
                {ubSemi1 && <MatchupCard match={ubSemi1} onUpdateScore={onUpdateScore} />}
                {ubSemi2 && <MatchupCard match={ubSemi2} onUpdateScore={onUpdateScore} />}
              </div>
              <div className="hidden lg:flex justify-center items-center">
                <ArrowRight className="text-accent w-16 h-16 animate-pulse" />
              </div>
              <div className="flex items-center">
                {ubFinal && <MatchupCard match={ubFinal} onUpdateScore={onUpdateScore} />}
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center text-muted-foreground">
             <ArrowDown className="w-12 h-12 text-primary" />
             <span className="text-xl font-semibold ml-4">Loser of Upper Final drops to Lower Final</span>
             <ArrowDown className="w-12 h-12 text-primary" />
          </div>


          {/* Lower Bracket */}
          <div>
            <h2 className="text-3xl font-bold text-center text-secondary-foreground tracking-tight mb-8">Lower Bracket</h2>
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4 items-center">
               <div className="flex items-center">
                 {lbRound1 && <MatchupCard match={lbRound1} onUpdateScore={onUpdateScore} />}
               </div>
               <div className="hidden lg:flex justify-center items-center">
                 <ArrowRight className="text-accent w-16 h-16 animate-pulse" />
               </div>
               <div className="flex items-center">
                {lbFinal && <MatchupCard match={lbFinal} onUpdateScore={onUpdateScore} />}
               </div>
             </div>
          </div>

          <div className="flex justify-center items-center text-muted-foreground">
             <ArrowDown className="w-12 h-12 text-accent animate-pulse" />
             <span className="text-2xl font-bold ml-4 text-primary">To the Grand Final!</span>
             <ArrowDown className="w-12 h-12 text-accent animate-pulse" />
          </div>

          {/* Grand Final */}
          <div>
            <h2 className="text-4xl font-black text-center text-accent tracking-wider mb-8">Grand Final</h2>
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                {grandFinal && <MatchupCard match={grandFinal} onUpdateScore={onUpdateScore} />}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
