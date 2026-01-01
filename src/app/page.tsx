'use client';

import { useState } from 'react';
import { PlayerInputForm } from '@/components/tournament/player-input-form';
import { Bracket } from '@/components/tournament/bracket';
import { WinnerDisplay } from '@/components/tournament/winner-display';
import { Button } from '@/components/ui/button';
import { Rocket, Trophy } from 'lucide-react';
import type { Match } from '@/components/tournament/matchup-card';

const initialMatches: Match[] = [
  // Upper Bracket
  { id: 1, round: 1, bracket: 'upper', players: [null, null], scores: [], winner: null, name: "Upper Semi-Final 1" },
  { id: 2, round: 1, bracket: 'upper', players: [null, null], scores: [], winner: null, name: "Upper Semi-Final 2" },
  { id: 5, round: 2, bracket: 'upper', players: [null, null], scores: [], winner: null, name: "Upper Final" },
  // Lower Bracket
  { id: 3, round: 1, bracket: 'lower', players: [null, null], scores: [], winner: null, name: "Lower Round 1" },
  { id: 4, round: 2, bracket: 'lower', players: [null, null], scores: [], winner: null, name: "Lower Final" },
  // Grand Final
  { id: 6, round: 3, bracket: 'grand', players: [null, null], scores: [], winner: null, name: "Grand Final" },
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

    const newMatches: Match[] = [
      { id: 1, round: 1, bracket: 'upper', players: [shuffled[0], shuffled[1]], scores: [], winner: null, name: "Upper Semi-Final 1" },
      { id: 2, round: 1, bracket: 'upper', players: [shuffled[2], shuffled[3]], scores: [], winner: null, name: "Upper Semi-Final 2" },
      { id: 3, round: 1, bracket: 'lower', players: [null, null], scores: [], winner: null, name: "Lower Round 1" },
      { id: 4, round: 2, bracket: 'lower', players: [null, null], scores: [], winner: null, name: "Lower Final" },
      { id: 5, round: 2, bracket: 'upper', players: [null, null], scores: [], winner: null, name: "Upper Final" },
      { id: 6, round: 3, bracket: 'grand', players: [null, null], scores: [], winner: null, name: "Grand Final" },
    ];

    setMatches(newMatches);
    setTournamentWinner(null);
    setTournamentStarted(true);
  };

  const handleUpdateScore = (matchId: number, score1: number, score2: number) => {
    setMatches((currentMatches) => {
      const newMatches = JSON.parse(JSON.stringify(currentMatches));
      
      const matchIndex = newMatches.findIndex((m: Match) => m.id === matchId);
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
        const loser = score1 < score2 ? player1 : player2;
        
        // --- Logic for Double Elimination ---

        // After WB Round 1 (Matches 1 & 2)
        if (currentMatch.id === 1 || currentMatch.id === 2) {
          const m1 = newMatches.find((m: Match) => m.id === 1);
          const m2 = newMatches.find((m: Match) => m.id === 2);

          // Populate WB Final (Match 5)
          const m5 = newMatches.find((m: Match) => m.id === 5);
          if (m5) {
            m5.players = [m1?.winner || null, m2?.winner || null];
          }

          // Populate LB Round 1 (Match 3)
          const m3 = newMatches.find((m: Match) => m.id === 3);
          if (m3) {
            const m1Loser = m1?.winner ? (m1.players.find(p => p !== m1.winner) || null) : null;
            const m2Loser = m2?.winner ? (m2.players.find(p => p !== m2.winner) || null) : null;
            m3.players = [m1Loser, m2Loser];
          }
        }

        // After LB Round 1 (Match 3)
        if (currentMatch.id === 3) {
          const m5 = newMatches.find((m: Match) => m.id === 5);
          const m5Loser = m5?.winner ? (m5.players.find(p => p !== m5.winner) || null) : null;
          const m4 = newMatches.find((m: Match) => m.id === 4);
          if (m4) {
            m4.players = [currentMatch.winner, m5Loser];
          }
        }
        
        // After WB Final (Match 5)
        if (currentMatch.id === 5) {
          const m3 = newMatches.find((m: Match) => m.id === 3);
          const m3Winner = m3?.winner || null;
          const m4 = newMatches.find((m: Match) => m.id === 4);
          if (m4) {
            m4.players = [m3Winner, loser];
          }

          // Populate Grand Final (Match 6) if LB final is already decided
          const m4Winner = newMatches.find((m: Match) => m.id === 4)?.winner;
          const m6 = newMatches.find((m: Match) => m.id === 6);
          if (m6) {
             m6.players = [currentMatch.winner, m4Winner || null];
          }
        }

        // After LB Final (Match 4)
        if (currentMatch.id === 4) {
          const m5Winner = newMatches.find((m: Match) => m.id === 5)?.winner;
          const m6 = newMatches.find((m: Match) => m.id === 6);
          if (m6) {
            m6.players = [m5Winner || null, currentMatch.winner];
          }
        }

        // After Grand Final (Match 6)
        if (currentMatch.id === 6) {
          setTournamentWinner(currentMatch.winner);
        }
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
              Ready to find out who's the best? Enter the names of the four competitors below to generate your double-elimination tournament bracket.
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
