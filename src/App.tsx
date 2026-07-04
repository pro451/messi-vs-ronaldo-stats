import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis
} from 'recharts';
import { Trophy, Goal, Users, Zap } from 'lucide-react';

const mainStats = [
  { metric: 'Ballon dOr', messi: 8, ronaldo: 5 },
  { metric: 'Golden Shoes', messi: 6, ronaldo: 4 },
  { metric: 'Assists', messi: 374, ronaldo: 254 },
  { metric: 'Direct FK Goals', messi: 65, ronaldo: 63 }
];

const profileData = [
  { subject: 'Playmaking', A: 98, B: 75 },
  { subject: 'Finishing', A: 96, B: 98 },
  { subject: 'Dribbling', A: 99, B: 82 },
  { subject: 'Passing', A: 97, B: 80 },
  { subject: 'Physicality', A: 70, B: 95 }
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans">
      <header className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Messi vs Ronaldo: The Statistical Superiority
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Why many analysts consider Lionel Messi the more complete player based on goal efficiency, creation metrics, and individual honors.
        </p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Main Awards Chart */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-6">
            <Trophy className="text-yellow-500" />
            <h2 className="text-xl font-bold">Individual Honors</h2>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mainStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="metric" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="messi" name="Messi" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="ronaldo" name="Ronaldo" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Playstyle Radar Chart */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="text-blue-500" />
            <h2 className="text-xl font-bold">Playstyle Profile (Out of 100)</h2>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={profileData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" />
                <Radar name="Messi" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Radar name="Ronaldo" dataKey="B" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
          <Goal className="text-blue-400 mb-3" />
          <h3 className="text-xl font-bold mb-2">Output Efficiency</h3>
          <p className="text-slate-400 text-sm">
            Messi averages a goal or assist every 71 minutes of play across his career, 
            compared to Ronaldo's 88 minutes. This higher per-minute productivity 
            is a key differentiator in offensive impact.
          </p>
        </div>

        <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
          <Users className="text-blue-400 mb-3" />
          <h3 className="text-xl font-bold mb-2">The Playmaker Advantage</h3>
          <p className="text-slate-400 text-sm">
            Messi has won the IFFHS World's Best Playmaker award 5 times. 
            His ability to control the tempo of the game and create 120+ more 
            career assists makes him a dual-threat goalscorer and creator.
          </p>
        </div>

        <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
          <Trophy className="text-blue-400 mb-3" />
          <h3 className="text-xl font-bold mb-2">Collective Success</h3>
          <p className="text-slate-400 text-sm">
            With 44 trophies, Lionel Messi is the most decorated player in history. 
            His World Cup win in 2022 serves as a statistical and thematic peak 
            that many argue settles the debate.
          </p>
        </div>
      </section>

      <footer className="text-center mt-16 text-slate-500 text-xs">
        Data sources include Opta, IFFHS, and official career databases. Stats updated as of 2024.
      </footer>
    </div>
  );
}
