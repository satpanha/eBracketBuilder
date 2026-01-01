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
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Futbol, Users } from 'lucide-react';

const formSchema = z.object({
  player1: z.string().min(1, 'Player 1 name is required'),
  player2: z.string().min(1, 'Player 2 name is required'),
  player3: z.string().min(1, 'Player 3 name is required'),
  player4: z.string().min(1, 'Player 4 name is required'),
});

type PlayerInputFormValues = z.infer<typeof formSchema>;

interface PlayerInputFormProps {
  onStartTournament: (players: PlayerInputFormValues) => void;
}

export function PlayerInputForm({ onStartTournament }: PlayerInputFormProps) {
  const form = useForm<PlayerInputFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      player1: '',
      player2: '',
      player3: '',
      player4: '',
    },
  });

  return (
    <Card className="w-full max-w-lg mx-auto shadow-xl">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-primary">
          <Users />
          Enter Player Names
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onStartTournament)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="player1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Player 1</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Messi" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="player2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Player 2</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Ronaldo" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="player3"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Player 3</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Neymar" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="player4"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Player 4</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Mbappe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full" size="lg">
              <Futbol className="mr-2 h-5 w-5" />
              Generate Bracket
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
