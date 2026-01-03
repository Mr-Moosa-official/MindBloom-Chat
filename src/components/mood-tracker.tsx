'use client';

import { useState } from 'react';
import { Smile, Frown, Meh, HeartPulse, Wind } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import useLocalStorage from '@/lib/hooks/use-local-storage';
import MoodChart from './mood-chart';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export type Mood = {
  name: 'Happy' | 'Sad' | 'Neutral' | 'Anxious' | 'Calm';
  icon: React.ElementType;
  color: string;
};

export type MoodLog = {
  date: string;
  mood: Mood['name'];
};

const moods: Mood[] = [
  { name: 'Happy', icon: Smile, color: 'text-green-500' },
  { name: 'Calm', icon: Wind, color: 'text-blue-500' },
  { name: 'Neutral', icon: Meh, color: 'text-yellow-500' },
  { name: 'Anxious', icon: HeartPulse, color: 'text-orange-500' },
  { name: 'Sad', icon: Frown, color: 'text-red-500' },
];

export default function MoodTracker() {
  const [moodHistory, setMoodHistory] = useLocalStorage<MoodLog[]>('moodHistory', []);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleMoodSelect = (moodName: Mood['name']) => {
    const today = new Date().toISOString().split('T')[0];
    const newLog: MoodLog = { date: today, mood: moodName };

    // Replace if already logged today, otherwise add new
    const todayEntryIndex = moodHistory.findIndex(log => log.date === today);
    if (todayEntryIndex !== -1) {
      const updatedHistory = [...moodHistory];
      updatedHistory[todayEntryIndex] = newLog;
      setMoodHistory(updatedHistory);
    } else {
      setMoodHistory([...moodHistory, newLog]);
    }

    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 3000);
  };
  
  const todayEntry = moodHistory.find(log => log.date === new Date().toISOString().split('T')[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="font-headline">Daily Mood Check-in</CardTitle>
          <CardDescription>How are you feeling today?</CardDescription>
        </CardHeader>
        <CardContent>
          {showConfirmation && todayEntry && (
            <Alert className="mb-4 bg-accent border-accent-foreground/20">
              <Smile className="h-4 w-4" />
              <AlertTitle>Thanks for sharing!</AlertTitle>
              <AlertDescription>
                You've logged your mood as {todayEntry.mood}.
              </AlertDescription>
            </Alert>
          )}
          <div className="flex flex-wrap justify-center gap-4">
            {moods.map((mood) => (
              <Button
                key={mood.name}
                variant="outline"
                size="lg"
                className={cn(
                  "flex flex-col h-20 w-20 gap-2 transition-all duration-200",
                  todayEntry?.mood === mood.name && "bg-accent ring-2 ring-primary"
                )}
                onClick={() => handleMoodSelect(mood.name)}
                aria-pressed={todayEntry?.mood === mood.name}
              >
                <mood.icon className={cn("h-8 w-8", mood.color)} />
                <span className="text-xs">{mood.name}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-headline">Your Mood Over Time</CardTitle>
          <CardDescription>A visualization of your recent mood entries.</CardDescription>
        </CardHeader>
        <CardContent>
          <MoodChart data={moodHistory} />
        </CardContent>
      </Card>
    </div>
  );
}
