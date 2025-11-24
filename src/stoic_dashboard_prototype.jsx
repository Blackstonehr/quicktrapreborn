// FULL STOIC DASHBOARD PROTOTYPE
// Combines gradient sections, SVG-glow, virtue themes, and momentum tracker

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

const rituals = [
  'Brush teeth',
  'Shower / shave / oil',
  'Good breakfast',
  'Make the bed',
  '15m walk (no vape, only thoughts)',
  'Box breathing',
  'Watch psychology GOATs',
  'Journal (≤15m)',
  "Gym (3x/week) – you don't have 4 in you, do you?",
  '2L water',
  'Night protocol'
];

export default function StoicDashboard() {
  const [intent, setIntent] = useState('');
  const [checked, setChecked] = useState<string[]>([]);

  const toggle = (item: string) => {
    setChecked((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  return (
    <div className="scroll-smooth font-[Prototype]">
      {/* Navigation */}
      <nav className="fixed top-4 inset-x-0 mx-auto max-w-fit px-6 py-2 rounded-xl backdrop-blur-md bg-white/20 border border-white/30 shadow-lg z-50">
        <ul className="flex gap-6 text-sm font-semibold text-black">
          <li><a href="#wisdom">Wisdom</a></li>
          <li><a href="#courage">Courage</a></li>
          <li><a href="#temperance">Temperance</a></li>
          <li><a href="#justice">Justice</a></li>
        </ul>
      </nav>

      {/* Section 1: Wisdom */}
      <section id="wisdom" className="min-h-screen flex flex-col justify-center items-center px-4 text-white bg-gradient-to-br from-black via-zinc-900 to-indigo-900">
        <h1 className="text-3xl mb-6 italic text-center">“Beyond the warmth lies the ice in your veins.”</h1>
        <Card className="bg-zinc-800/80 border border-white/10 rounded-xl max-w-xl w-full">
          <CardContent className="p-6 text-xl text-center text-[#c7baff] italic">
            “Your potential is not behind you. It’s in front of you.”
          </CardContent>
        </Card>
        <div className="mt-6 w-full max-w-lg">
          <label htmlFor="intent" className="text-sm text-white/70 mb-1 block">Today I want to...</label>
          <Input
            id="intent"
            className="bg-white/10 border border-white/20 px-4 py-2 rounded-lg w-full"
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            placeholder="Write your focus..."
          />
        </div>
      </section>

      {/* Section 2: Courage */}
      <section id="courage" className="min-h-screen flex flex-col justify-center items-center px-4 text-white bg-gradient-to-br from-neutral-900 via-zinc-800 to-amber-900">
        <h1 className="text-2xl mb-6">“Hard work is hard, but being consistent takes a warrior.”</h1>
        <Card className="bg-zinc-800/80 border border-white/10 rounded-xl max-w-xl w-full">
          <CardContent className="p-6 space-y-4">
            {rituals.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <Checkbox
                  checked={checked.includes(item)}
                  onCheckedChange={() => toggle(item)}
                  className="bg-white/10 border-white/30"
                />
                <span className={`text-white/90 ${checked.includes(item) ? 'line-through opacity-50' : ''}`}>{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Section 3: Temperance */}
      <section id="temperance" className="min-h-screen flex flex-col justify-center items-center px-4 text-white bg-gradient-to-br from-slate-900 via-gray-800 to-purple-900">
        <h1 className="text-2xl mb-6 italic">“Just breathe. Memento Mori.”</h1>
        <p className="max-w-xl text-center text-white/70 text-md">Mood sliders, breath animations, focus soundtrack area will live here.</p>
      </section>

      {/* Section 4: Justice */}
      <section id="justice" className="min-h-screen flex flex-col justify-center items-center px-4 text-white bg-gradient-to-br from-gray-900 via-slate-800 to-black relative">
        <h1 className="text-3xl mb-6">The Commitment</h1>
        <p className="text-white/60 text-center max-w-xl">End-of-day reflection, final journal entry, and audio or insight recorder.</p>
        <div className="absolute bottom-10 right-10 text-sm italic text-white/30">— Signed by the man you’re becoming</div>
      </section>
    </div>
  );
}
