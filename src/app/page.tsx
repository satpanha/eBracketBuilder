'use client';

import { useState } from 'react';
import { PlayerInputForm } from '@/components/tournament/player-input-form';
import { Bracket } from '@/components/tournament/bracket';
import { WinnerDisplay } from '@/components/tournament/winner-display';
import { Button } from '@/components/ui/button';
import { Rocket, Trophy } from 'lucide-react';
import type { Match } from '@/components/tournament/matchup-card';

const initialMatches: Match[] = [
  { id: 1, round: 1, players: [null, null], scores: [], winner: null },
  { id: 2, round: 1, players: [null, null], scores: [], winner: null },
  { id: 3, round: 2, players: [null, null], scores: [], winner: null },
];

export default function Home() {
  const [tournamentStarted, setTournamentStarted] = useState(false);
  const [matches, setMatches] = useState<Match[]>(initialMatches);
  const [tournamentWinner, setTournamentWinner] = useState<string | null>(null);

  const handleStartTournament = (playerNames: {
    player1: string;
    player2: string;
    player3: string;
    player4: string;
  }) => {
    const playerList = Object.values(playerNames);
    const shuffled = [...playerList].sort(() => 0.5 - Math.random());

    setMatches([
      { id: 1, round: 1, players: [shuffled[0], shuffled[1]], scores: [], winner: null },
      { id: 2, round: 1, players: [shuffled[2], shuffled[3]], scores: [], winner: null },
      { id: 3, round: 2, players: [null, null], scores: [], winner: null },
    ]);
    setTournamentWinner(null);
    setTournamentStarted(true);
  };

  const handleUpdateScore = (matchId: number, score1: number, score2: number) => {
    setMatches((currentMatches) => {
      const newMatches = currentMatches.map((m) => ({ ...m, players: [...m.players] as [string | null, string | null], scores: [...m.scores] as [number, number] | [] }));
      const matchIndex = newMatches.findIndex((m) => m.id === matchId);
      if (matchIndex === -1) return currentMatches;

      const currentMatch = newMatches[matchIndex];
      currentMatch.scores = [score1, score2];
      
      const player1 = currentMatch.players[0];
      const player2 = currentMatch.players[1];

      if (player1 && player2) {
         if (score1 === score2) {
          alert("Scores cannot be tied. Please enter a winner.");
          return currentMatches;
        }
        currentMatch.winner = score1 > score2 ? player1 : player2;
      }

      if (currentMatch.round === 1) {
        const finalMatch = newMatches.find((m) => m.id === 3);
        if (finalMatch) {
          const semi1Winner = newMatches[0].winner;
          const semi2Winner = newMatches[1].winner;
          finalMatch.players = [semi1Winner, semi2Winner];
        }
      } else if (currentMatch.round === 2) {
        setTournamentWinner(currentMatch.winner);
      }
      return newMatches;
    });
  };

  const handleReset = () => {
    setTournamentStarted(false);
    setMatches(initialMatches);
    setTournamentWinner(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-primary text-primary-foreground py-4 px-4 md:px-8 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Trophy className="w-8 h-8" />
            <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">
              eBracketBuilder
            </h1>
          </div>
          {tournamentStarted && (
            <Button variant="secondary" onClick={handleReset}>New Tournament</Button>
          )}
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 md:p-8">
        {!tournamentStarted ? (
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex justify-center mb-6">
              <Rocket className="w-16 h-16 text-primary animate-pulse" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Welcome to the eFootball Arena!
            </h2>
            <p className="text-muted-foreground mb-8">
              Ready to find out who's the best? Enter the names of the four competitors below to generate your tournament bracket.
            </p>
            <PlayerInputForm onStartTournament={handleStartTournament} />
          </div>
        ) : (
          <div className="space-y-12">
            {tournamentWinner ? (
              <WinnerDisplay winner={tournamentWinner} onReset={handleReset} />
            ) : (
               <Bracket matches={matches} onUpdateScore={handleUpdateScore} />
            )}
          </div>
        )}
      </main>
      <footer className="py-4 px-8 text-center text-muted-foreground text-sm">
        <p>Built for the love of eFootball. May the best player win!</p>
      </footer>
    </div>
  );
}
