import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { PalmonStats } from '../types';

interface StatChartProps {
  stats: PalmonStats;
}

export const StatChart: React.FC<StatChartProps> = ({ stats }) => {
  const data = [
    { subject: 'HP', A: stats.hp, fullMark: 150 },
    { subject: 'ATK', A: stats.attack, fullMark: 150 },
    { subject: 'DEF', A: stats.defense, fullMark: 150 },
    { subject: 'SPD', A: stats.speed, fullMark: 150 },
    { subject: 'STM', A: stats.stamina, fullMark: 150 },
  ];

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#475569" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
          <Radar
            name="Stats"
            dataKey="A"
            stroke="#0ea5e9"
            strokeWidth={2}
            fill="#0ea5e9"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};