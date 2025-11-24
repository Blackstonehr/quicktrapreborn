// Plan: Build four virtue sections with anchored nav, persisted habits, sliders, and reflections.
import { type ChangeEvent, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { HabitCard } from '@/components/HabitCard';
import { Sparkline } from '@/components/Sparkline';
import { usePersistentState } from '@/hooks/usePersistentState';

type Habit = {
  id: string;
  label: string;
  subLabel?: string;
};

type WisdomHabit = {
  id: string;
  label: string;
};

type SliderField = {
  id: 'mind' | 'body' | 'confidence';
  label: string;
  description: string;
};

type PreIntentPrompt = {
  id: string;
  label: string;
};

type HabitLog = Record<string, string[]>;
type SliderHistory = Record<string, number[]>;

const NAV_ITEMS = [
  { id: 'wisdom', label: 'Wisdom' },
  { id: 'courage', label: 'Courage' },
  { id: 'temperance', label: 'Temperance' },
  { id: 'justice', label: 'Justice' },
];

const WISDOM_HABITS: WisdomHabit[] = [
  { id: 'alarm-fight', label: 'Alarm rings, you fight (no snooze)' },
  { id: 'out-of-bed', label: 'Out of bed' },
  { id: 'make-bed-perfect', label: 'Make bed perfectly' },
  { id: 'water-salt', label: '500ml water + salt' },
  { id: 'morning-walk', label: '15m walk' },
  { id: 'no-vape', label: 'Still no vape' },
  { id: 'healthy-meal-1', label: '✅ Healthy meal #1' },
];

const COURAGE_HABITS: Habit[] = [
  { id: 'brush-teeth', label: 'Brush teeth' },
  { id: 'shower', label: 'Shower' },
  { id: 'coconut-oil', label: 'Coconut oil' },
  { id: 'breakfast', label: 'Good breakfast' },
  { id: 'gym', label: 'Gym (3x/week)', subLabel: "you don't have 4 in you, do you?" },
  { id: 'psychology', label: 'Watch psych GOATs' },
  { id: 'journal', label: 'Journal (≤15min)' },
  { id: 'water', label: '2L water' },
  { id: 'healthy-meal-2', label: '✅ Healthy meal #2' },
];

const TEMPERANCE_HABITS: WisdomHabit[] = [
  { id: 'healthy-meal-3', label: '✅ Healthy meal #3' },
];

const PRE_INTENT_PROMPTS: PreIntentPrompt[] = [
  { id: 'box-breathing', label: 'Box breathing' },
  { id: 'spiritual-content', label: '15m educational/spiritual content' },
];

const SLIDERS: SliderField[] = [
  { id: 'mind', label: 'Mind', description: 'Focus, clarity, and mental calm.' },
  { id: 'body', label: 'Body', description: 'Strength, recovery, and presence.' },
  { id: 'confidence', label: 'Confidence', description: 'Self-assurance and conviction.' },
];

const formatDateKey = (date: Date) => date.toISOString().slice(0, 10);

const previousDateKey = (dateKey: string) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  utcDate.setUTCDate(utcDate.getUTCDate() - 1);
  return formatDateKey(utcDate);
};

const calculateStreak = (dates: string[], todayKey: string) => {
  const completionSet = new Set(dates);
  let streak = 0;
  let cursor = todayKey;

  while (completionSet.has(cursor)) {
    streak += 1;
    cursor = previousDateKey(cursor);
  }

  return streak;
};

const App = () => {
  const todayKey = useMemo(() => formatDateKey(new Date()), []);
  const [wisdomHabitLog, setWisdomHabitLog] = usePersistentState<HabitLog>('stoic-wisdom-habits', {});
  const [courageHabitLog, setCourageHabitLog] = usePersistentState<HabitLog>('stoic-courage-habits', {});
  const [temperanceHabitLog, setTemperanceHabitLog] = usePersistentState<HabitLog>('stoic-temperance-habits', {});
  const [justiceHabitLog, setJusticeHabitLog] = usePersistentState<HabitLog>('stoic-justice-habits', {});
  const [sliderValues, setSliderValues] = usePersistentState<Record<SliderField['id'], number>>(
    'stoic-sliders',
    {
      mind: 55,
      body: 55,
      confidence: 55,
    },
  );
  const [sliderHistory, setSliderHistory] = usePersistentState<SliderHistory>('stoic-slider-history', {
    mind: [],
    body: [],
    confidence: [],
  });
  const [selectedPreIntent, setSelectedPreIntent] = usePersistentState<string>('stoic-pre-intent', '');
  const [dailyNotes, setDailyNotes] = usePersistentState<string>('stoic-daily-notes', '');
  const [reflection, setReflection] = usePersistentState<string>('stoic-reflection', '');

  const totalHabits =
    WISDOM_HABITS.length + COURAGE_HABITS.length + TEMPERANCE_HABITS.length + 1; // +1 for night protocol
  const completedHabits = useMemo(() => {
    const wisdomCompleted = WISDOM_HABITS.filter((h) => wisdomHabitLog[h.id]?.includes(todayKey)).length;
    const courageCompleted = COURAGE_HABITS.filter((h) => courageHabitLog[h.id]?.includes(todayKey)).length;
    const temperanceCompleted = TEMPERANCE_HABITS.filter((h) =>
      temperanceHabitLog[h.id]?.includes(todayKey),
    ).length;
    const justiceCompleted = justiceHabitLog['night-protocol']?.includes(todayKey) ? 1 : 0;
    return wisdomCompleted + courageCompleted + temperanceCompleted + justiceCompleted;
  }, [wisdomHabitLog, courageHabitLog, temperanceHabitLog, justiceHabitLog, todayKey]);

  const completionPercentage = totalHabits > 0 ? (completedHabits / totalHabits) * 100 : 0;

  const isWisdomHabitComplete = (habitId: string) => wisdomHabitLog[habitId]?.includes(todayKey) ?? false;
  const isCourageHabitComplete = (habitId: string) => courageHabitLog[habitId]?.includes(todayKey) ?? false;
  const isTemperanceHabitComplete = (habitId: string) =>
    temperanceHabitLog[habitId]?.includes(todayKey) ?? false;
  const isJusticeHabitComplete = (habitId: string) => justiceHabitLog[habitId]?.includes(todayKey) ?? false;

  const handleWisdomHabitChange = (habitId: string, checked: boolean) => {
    setWisdomHabitLog((prev) => {
      const currentDates = new Set(prev[habitId] ?? []);
      if (checked) {
        currentDates.add(todayKey);
      } else {
        currentDates.delete(todayKey);
      }

      return {
        ...prev,
        [habitId]: Array.from(currentDates).sort(),
      };
    });
  };

  const handleCourageHabitChange = (habitId: string, checked: boolean) => {
    setCourageHabitLog((prev) => {
      const currentDates = new Set(prev[habitId] ?? []);
      if (checked) {
        currentDates.add(todayKey);
      } else {
        currentDates.delete(todayKey);
      }

      return {
        ...prev,
        [habitId]: Array.from(currentDates).sort(),
      };
    });
  };

  const handleTemperanceHabitChange = (habitId: string, checked: boolean) => {
    setTemperanceHabitLog((prev) => {
      const currentDates = new Set(prev[habitId] ?? []);
      if (checked) {
        currentDates.add(todayKey);
      } else {
        currentDates.delete(todayKey);
      }

      return {
        ...prev,
        [habitId]: Array.from(currentDates).sort(),
      };
    });
  };

  const handleJusticeHabitChange = (habitId: string, checked: boolean) => {
    setJusticeHabitLog((prev) => {
      const currentDates = new Set(prev[habitId] ?? []);
      if (checked) {
        currentDates.add(todayKey);
      } else {
        currentDates.delete(todayKey);
      }

      return {
        ...prev,
        [habitId]: Array.from(currentDates).sort(),
      };
    });
  };

  const handleSliderChange = (id: SliderField['id'], value: number) => {
    setSliderValues((prev) => ({
      ...prev,
      [id]: value,
    }));

    setSliderHistory((prev) => {
      const currentHistory = prev[id] ?? [];
      const lastDate = formatDateKey(new Date(Date.now() - 86400000));

      if (lastDate === todayKey && currentHistory.length > 0) {
        const updated = [...currentHistory];
        updated[updated.length - 1] = value;
        return { ...prev, [id]: updated };
      }

      return {
        ...prev,
        [id]: [...currentHistory.slice(-29), value],
      };
    });
  };

  const handleDailyNotesChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setDailyNotes(event.target.value);
  };

  const handleReflectionChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setReflection(event.target.value);
  };

  const getStreak = (habitId: string, habitLog: HabitLog) => {
    return calculateStreak(habitLog[habitId] ?? [], todayKey);
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Animated breathing background that fills with habit completion */}
      <div
        className="fixed inset-0 -z-10 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(20, 83, 45, ${0.15 + completionPercentage * 0.003}), rgba(127, 29, 29, ${0.1 + completionPercentage * 0.002}), black)`,
          animation: 'breathe 8s ease-in-out infinite',
        }}
      />

      <nav
        aria-label="Virtue navigation"
        className="fixed left-1/2 top-4 z-50 w-[min(90vw,640px)] -translate-x-1/2 rounded-full border border-white/15 bg-white/10 px-6 py-3 shadow-[0_0_40px_rgba(59,130,246,0.35)] backdrop-blur-lg transition hover:bg-white/15 animate-glow"
      >
        <ul className="flex items-center justify-between text-sm font-semibold tracking-wide">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-white/80 transition hover:text-white focus-visible:outline-none focus-visible:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="flex flex-col relative z-0">
        <section
          id="wisdom"
          className="mica-glow relative flex min-h-screen items-center justify-center bg-black/40 px-6 py-24 backdrop-blur-xl"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 70%, rgba(0,255,0,0.05), transparent 60%), linear-gradient(to bottom right, #0f172a, #1e293b)',
          }}
        >
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Wisdom</p>
            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Beyond the warmth lies the ice in your veins
            </h1>

            <Card className="mt-10 w-full max-w-3xl bg-white/5">
              <CardContent className="space-y-4 p-6 sm:p-8">
                {WISDOM_HABITS.map((habit) => {
                  const checked = isWisdomHabitComplete(habit.id);
                  const streak = getStreak(habit.id, wisdomHabitLog);
                  return (
                    <HabitCard
                      key={habit.id}
                      id={habit.id}
                      label={habit.label}
                      checked={checked}
                      streak={streak}
                      onCheckedChange={(value) => handleWisdomHabitChange(habit.id, value)}
                    />
                  );
                })}
              </CardContent>
            </Card>

            <div className="mt-8 w-full max-w-3xl">
              <p className="mb-4 text-sm uppercase tracking-[0.2em] text-white/60 text-left">
                🔽 Pre-intent (choose one)
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                {PRE_INTENT_PROMPTS.map((prompt) => (
                  <button
                    key={prompt.id}
                    type="button"
                    onClick={() => setSelectedPreIntent(selectedPreIntent === prompt.id ? '' : prompt.id)}
                    className={`rounded-2xl border px-4 py-3 text-left transition ${
                      selectedPreIntent === prompt.id
                        ? 'border-emerald-400/50 bg-emerald-500/20 text-white'
                        : 'border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {prompt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="courage"
          className="flex min-h-screen items-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-amber-900 px-6 py-24"
        >
          <div className="mx-auto w-full max-w-5xl space-y-10">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-amber-200/70">Courage</p>
              <h2 className="mt-4 max-w-4xl text-balance text-3xl font-semibold leading-tight text-amber-50 sm:text-4xl">
                Hard work is hard, but being consistent takes a warrior
              </h2>
            </div>

            <Card className="bg-white/5">
              <CardContent className="space-y-5 p-6 sm:p-10">
                {COURAGE_HABITS.map((habit) => {
                  const checked = isCourageHabitComplete(habit.id);
                  const streak = getStreak(habit.id, courageHabitLog);
                  return (
                    <HabitCard
                      key={habit.id}
                      id={habit.id}
                      label={habit.label}
                      subLabel={habit.subLabel}
                      checked={checked}
                      streak={streak}
                      onCheckedChange={(value) => handleCourageHabitChange(habit.id, value)}
                    />
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </section>

        <section
          id="temperance"
          className="mica-glow flex min-h-screen items-center bg-black/40 px-6 py-24 backdrop-blur-xl"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 70%, rgba(0,255,0,0.05), transparent 60%), linear-gradient(to bottom right, #0f172a, #1e293b)',
          }}
        >
          <div className="mx-auto w-full max-w-4xl space-y-8">
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-200/70">
                Temperance
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight text-emerald-50 sm:text-4xl">
                Just breathe. Memento Mori.
              </h2>
            </div>

            <Card className="bg-white/5">
              <CardContent className="space-y-4 p-6 sm:p-8">
                {TEMPERANCE_HABITS.map((habit) => {
                  const checked = isTemperanceHabitComplete(habit.id);
                  const streak = getStreak(habit.id, temperanceHabitLog);
                  return (
                    <HabitCard
                      key={habit.id}
                      id={habit.id}
                      label={habit.label}
                      checked={checked}
                      streak={streak}
                      onCheckedChange={(value) => handleTemperanceHabitChange(habit.id, value)}
                    />
                  );
                })}
              </CardContent>
            </Card>

            <Card className="border border-white/10 bg-white/5 backdrop-blur-md shadow-inner">
              <CardContent className="space-y-3 p-6 sm:p-8">
                {SLIDERS.map((slider) => {
                  const current = sliderValues[slider.id];
                  const history = sliderHistory[slider.id] ?? [];
                  const darkGreen = '#0f3d2e';
                  const ambientRed = '#ff4d4f';
                  const showSparkline = slider.id === 'mind' || slider.id === 'body';

                  return (
                    <div key={slider.id} className="space-y-2">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between">
                          <p className="text-lg font-semibold text-white">{slider.label}</p>
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-white/60">{current}/100</span>
                            <span
                              aria-hidden
                              className="h-3 w-3 rounded-full shadow-md"
                              style={{ backgroundColor: ambientRed }}
                            />
                          </div>
                        </div>
                        <p className="text-sm text-white/55">{slider.description}</p>
                      </div>
                      <div className="relative">
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={current}
                          onChange={(event) =>
                            handleSliderChange(slider.id, Number(event.target.value))
                          }
                          className="h-3 w-full appearance-none rounded-full bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                          style={{
                            background: `linear-gradient(90deg, ${darkGreen} ${current}%, rgba(255,255,255,0.1) ${current}%)`,
                          }}
                          aria-label={`${slider.label} slider`}
                        />
                      </div>
                      {showSparkline && history.length > 0 && (
                        <div className="flex items-center gap-3">
                          <Sparkline values={history} color={ambientRed} />
                          <span className="text-xs text-white/50">Last 30 days</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="bg-white/5">
              <CardContent className="space-y-4 p-6 sm:p-8">
                <label
                  htmlFor="daily-notes"
                  className="text-sm uppercase tracking-[0.2em] text-white/60"
                >
                  Daily Notes
                </label>
                <textarea
                  id="daily-notes"
                  value={dailyNotes}
                  onChange={handleDailyNotesChange}
                  placeholder="Capture thoughts, insights, or observations..."
                  className="h-32 w-full rounded-2xl border border-white/10 bg-black/40 p-4 text-base text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                />
                <p className="text-xs text-white/50">Auto-saved locally.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section
          id="justice"
          className="relative flex min-h-screen items-center bg-gradient-to-br from-black via-gray-900 to-gray-950 px-6 py-24"
        >
          <div className="mx-auto w-full max-w-4xl space-y-8 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Justice</p>
            <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
              The Commitment
            </h2>
            <p className="text-white/70">
              Close the day with ruthless honesty. Empty the mind before the night.
            </p>

            <Card className="bg-white/5">
              <CardContent className="space-y-6 p-6 sm:p-10">
                <HabitCard
                  id="night-protocol"
                  label="✅ Night protocol: must consume high-quality content"
                  checked={isJusticeHabitComplete('night-protocol')}
                  streak={getStreak('night-protocol', justiceHabitLog)}
                  onCheckedChange={(value) => handleJusticeHabitChange('night-protocol', value)}
                />

                <div className="space-y-4">
                  <label
                    htmlFor="reflection"
                    className="block text-sm uppercase tracking-[0.3em] text-white/60 text-left"
                  >
                    End-of-day reflection
                  </label>
                  <textarea
                    id="reflection"
                    value={reflection}
                    onChange={handleReflectionChange}
                    placeholder="Where did you win? Where did you fold?"
                    className="h-48 w-full rounded-3xl border border-white/10 bg-black/40 p-4 text-base text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                  />
                  <p className="text-sm text-white/50 text-left">Auto-saved locally for your eyes only.</p>
                </div>
              </CardContent>
            </Card>
            <p className="text-sm text-white/50">— Signed by the man you&apos;re becoming</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
