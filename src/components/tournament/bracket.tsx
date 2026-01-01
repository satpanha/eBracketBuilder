'use client';

import { MatchupCard, type Match } from '@/components/tournament/matchup-card';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface BracketProps {
  matches: Match[];
  onUpdateScore: (matchId: number, score1: number, score2: number) => void;
}

export function Bracket({ matches, onUpdateScore }: BracketProps) {
  const semiFinal1 = matches.find((m) => m.id === 1);
  const semiFinal2 = matches.find((m) => m.id === 2);
  const finalMatch = matches.find((m) => m.id === 3);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4 items-center">
          {/* Semi-finals */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-center text-primary tracking-tight">Semi-Finals</h2>
            {semiFinal1 && (
              <MatchupCard match={semiFinal1} onUpdateScore={onUpdateScore} />
            )}
            {semiFinal2 && (
              <MatchupCard match={semiFinal2} onUpdateScore={onUpdateScore} />
            )}
          </div>

          {/* Connector */}
          <div className="hidden lg:flex justify-center items-center">
            <ArrowRight className="text-accent w-16 h-16 animate-pulse" />
          </div>

          {/* Final */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-center text-primary tracking-tight">Final</h2>
            {finalMatch && (
              <MatchupCard match={finalMatch} onUpdateScore={onUpdateScore} />
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
