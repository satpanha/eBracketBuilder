'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export interface Match {
  id: number;
  round: number;
  bracket: 'upper' | 'lower' | 'grand';
  players: [string | null, string | null];
  scores: [number, number] | [];
  winner: string | null;
  name: string;
}

interface MatchupCardProps {
  match: Match;
  onUpdateScore: (matchId: number, score1: number, score2: number) => void;
}

const formSchema = z.object({
  score1: z.coerce.number().min(0, "Score can't be negative"),
  score2: z.coerce.number().min(0, "Score can't be negative"),
});

type ScoreFormValues = z.infer<typeof formSchema>;

export function MatchupCard({ match, onUpdateScore }: MatchupCardProps) {
  const { toast } = useToast();
  const form = useForm<ScoreFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      score1: match.scores[0] ?? undefined,
      score2: match.scores[1] ?? undefined,
    }
  });

  const [player1, player2] = match.players;
  const isMatchSet = player1 && player2;
  const isMatchFinished = match.winner !== null;

  const onSubmit = (data: ScoreFormValues) => {
    if (data.score1 === data.score2) {
      toast({
        title: "Invalid Score",
        description: "Ties are not allowed. Please declare a winner.",
        variant: "destructive",
      });
      return;
    }
    onUpdateScore(match.id, data.score1, data.score2);
  };
  
  const PlayerDisplay = ({ name, score, isWinner }: { name: string | null; score?: number; isWinner: boolean }) => (
    <div
      className={cn(
        'flex items-center justify-between p-3 rounded-md transition-all duration-300',
        isMatchFinished
          ? (isWinner ? 'bg-accent text-accent-foreground shadow-lg' : 'bg-muted/50 opacity-60')
          : 'bg-secondary',
        !name && 'bg-muted/30'
      )}
    >
      <span className={cn("font-bold", !name && "text-muted-foreground")}>{name || 'TBD'}</span>
      {isWinner && <Trophy className="w-5 h-5 text-amber-300" />}
      {isMatchFinished && score !== undefined && <span className="font-black text-2xl">{score}</span>}
    </div>
  );

  return (
    <Card className={cn('w-full mx-auto transition-shadow duration-300', isMatchFinished ? 'shadow-md bg-card/70' : 'shadow-lg hover:shadow-xl', match.bracket === 'grand' && 'border-accent border-2')}>
      <CardHeader className="text-center pb-2">
        <CardTitle className={cn("text-lg", match.bracket === 'grand' ? 'text-accent font-black' : 'text-primary')}>
          {match.name}
        </CardTitle>
        <CardDescription>Match {match.id}</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <PlayerDisplay name={player1} score={match.scores[0]} isWinner={isMatchFinished && match.winner === player1} />
              <div className="text-center font-bold text-muted-foreground">VS</div>
              <PlayerDisplay name={player2} score={match.scores[1]} isWinner={isMatchFinished && match.winner === player2} />
            </div>

            {!isMatchFinished && isMatchSet && (
              <div className="grid grid-cols-2 gap-4 pt-4">
                <FormField
                  control={form.control}
                  name="score1"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input type="number" placeholder={`${player1} score`} {...field} disabled={!isMatchSet} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="score2"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input type="number" placeholder={`${player2} score`} {...field} disabled={!isMatchSet} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
          </CardContent>
          {!isMatchFinished && isMatchSet && (
            <CardFooter>
              <Button type="submit" className="w-full" disabled={!isMatchSet}>
                Submit Score
              </Button>
            </CardFooter>
          )}
        </form>
      </Form>
    </Card>
  );
}
