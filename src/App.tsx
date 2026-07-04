import React from 'react';
import { Trophy, Target, Zap, Award, Star, BarChart2, ShieldCheck, TrendingUp } from 'lucide-react';

const StatBox = ({ label, value }: { label: string; value: string | number }) => (
  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors">
    <div className="text-2xl font-bold text-white">{value}</div>
    <div className="text-xs text-slate-400 uppercase tracking-widest mt-1">{label}</div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Hero Section */}
      <nav className="p-6 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter">
            <Star className="text-yellow-500 fill-yellow-500" />
            GOAT Debate
          </div>
          <div className="text-sm text-slate-500">Data Updated: 2024</div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
            THE MATHEMATICAL GOAT
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            While Ronaldo is the greatest athlete to play the sport, Messi is the greatest footballer. 
            Here is a breakdown of why the Argentine holds the edge.
          </p>
        </div>

        {/* Analysis Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {/* Efficiency Factor */}
          <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
            <div className="bg-blue-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Target className="text-blue-500" />
            </div>
            <h3 className="text-xl font-bold mb-4">Lethal Efficiency</h3>
            <p className="text-slate-400 mb-6">
              Messi averages higher goals-per-game (0.78) compared to Ronaldo (0.72) despite playing 
              deeper. He needs fewer shots to score and possesses a higher career completion rate for dribbles.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <StatBox label="Ballon d'Or" value="8" />
              <StatBox label="Golden Boots" value="6" />
            </div>
          </div>

          {/* Playmaking Factor */}
          <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
            <div className="bg-emerald-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Zap className="text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold mb-4">The Complete Playmaker</h3>
            <p className="text-slate-400 mb-6">
              Ronaldo is a goalscorer. Messi is a goalscorer, a playmaker, and a dribbler. 
              With 350+ career assists, Messi controls the tempo, the vision, and the final pass.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <StatBox label="Assists" value="360+" />
              <StatBox label="Chances Created" value="High" />
            </div>
          </div>

          {/* The Trophy Factor */}
          <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
            <div className="bg-yellow-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Trophy className="text-yellow-500" />
            </div>
            <h3 className="text-xl font-bold mb-4">The Final Word</h3>
            <p className="text-slate-400 mb-6">
              The 2022 World Cup completed the puzzle. Messi led Argentina as the tournament's best player, 
              cementing his legacy with the one trophy that eluded his rival.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <StatBox label="Trophies" value="44" />
              <StatBox label="World Cups" value="1" />
            </div>
          </div>
        </div>

        {/* Comparative Quote Section */}
        <div className="border-t border-slate-800 pt-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 italic text-blue-400">
                "Don't write about him, don't try to describe him. Just watch him."
              </h2>
              <p className="text-slate-400">
                - Pep Guardiola on Lionel Messi.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <ShieldCheck className="text-blue-500 shrink-0" />
                <div>
                  <h4 className="font-bold">Consistency</h4>
                  <p className="text-sm text-slate-500">15+ years at the absolute peak of tactical and technical performance.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <TrendingUp className="text-blue-500 shrink-0" />
                <div>
                  <h4 className="font-bold">Evolution</h4>
                  <p className="text-sm text-slate-500">Transitioned from a pace-heavy winger to a creative false-9 to the world's best deep-lying playmaker.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-32 text-center text-slate-600 border-t border-slate-900 pt-8">
          <p>© 2024 The Football Archive. All statistics reflective of career averages as of current data.</p>
        </footer>
      </main>
    </div>
  );
}
