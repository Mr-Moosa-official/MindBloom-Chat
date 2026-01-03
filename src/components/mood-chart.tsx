'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Mood, MoodLog } from './mood-tracker';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

interface MoodChartProps {
  data: MoodLog[];
}

const moodToValue: Record<Mood['name'], number> = {
  'Happy': 5,
  'Calm': 4,
  'Neutral': 3,
  'Anxious': 2,
  'Sad': 1,
};

const valueToMood: Record<number, Mood['name']> = {
  5: 'Happy',
  4: 'Calm',
  3: 'Neutral',
  2: 'Anxious',
  1: 'Sad',
};

const processDataForChart = (data: MoodLog[]) => {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  return last7Days.map(date => {
    const log = data.find(d => d.date === date);
    return {
      date,
      shortDate: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: log ? moodToValue[log.mood] : 0,
      mood: log ? log.mood : 'Not Logged'
    };
  });
};

export default function MoodChart({ data }: MoodChartProps) {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const chartData = processDataForChart(data);

  if (!isClient) {
    return <div className="h-[300px] w-full flex items-center justify-center"><p>Loading chart...</p></div>;
  }

  return (
    <div className="h-[300px] w-full">
      {chartData.every(d => d.value === 0) ? (
        <div className="flex h-full items-center justify-center">
            <p className="text-muted-foreground">Log your mood to see your history here.</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="shortDate" tickLine={false} axisLine={false} />
            <YAxis 
              domain={[0, 5]} 
              ticks={[1, 2, 3, 4, 5]}
              tickFormatter={(value) => valueToMood[value] || ''}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 'bold' }}
              formatter={(value, name, props) => [props.payload.mood, 'Mood']}
            />
            <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
