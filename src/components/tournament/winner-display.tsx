'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

interface WinnerDisplayProps {
  winner: string | null;
  onReset: () => void;
}

export function WinnerDisplay({ winner, onReset }: WinnerDisplayProps) {
  if (!winner) return null;

  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="flex justify-center"
    >
      <Card className="w-full max-w-md text-center bg-card shadow-2xl border-accent border-2">
        <CardHeader>
          <CardTitle className="text-3xl font-black text-accent tracking-wider">
            TOURNAMENT CHAMPION!
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [-5, 5, -5, 0],
            }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: 'reverse'
            }}
          >
            <Trophy className="w-32 h-32 text-amber-400" strokeWidth={1.5} />
          </motion.div>
          <p className="text-4xl font-bold text-primary">{winner}</p>
        </CardContent>
        <CardFooter>
            <Button onClick={onReset} className="w-full" size="lg" variant="default">
                Play Again!
            </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
