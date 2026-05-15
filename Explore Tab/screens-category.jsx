// Category screens: Workouts, Recipes, Mindfulness — and Library overlay.

// ── Workouts ──────────────────────────────────────────────────
function WorkoutsScreen() {
  const [filter, setFilter] = React.useState('All');
  const filters = ['All', 'Low impact', 'Yoga', 'Strength', 'Stretching', 'HIIT', 'Pilates', 'Boxing'];
  return (
    <div style={{ paddingBottom: 60 }}>
      <div style={{ padding: '16px 0 12px' }}>
        <ChipRow chips={filters} active={filter} onChange={setFilter} />
      </div>

      <Section title="Next up for you" gapTop={4}>
        <div style={{ padding: '0 16px' }}>
          <VideoCard image="assets/img/hero-yoga.jpg" duration="20 min"
            title="Morning vinyasa yoga" sub="from Yoga for beginners program"
            width="100%" large />
        </div>
      </Section>

      <Section title="More recommendations" action="See all" gapTop={28}>
        <Rail gap={10}>
          <VideoCard image="assets/img/program-1.jpg" duration="18 min" title="Kettlebell strength HIT" />
          <VideoCard image="assets/img/program-2.jpg" duration="22 min" title="High cardio dance at home" />
          <VideoCard image="assets/img/program-3.jpg" duration="15 min" title="Easy lakeside stretch" />
          <VideoCard image="assets/img/workout-3.jpg" duration="12 min" title="Core for back support" />
        </Rail>
      </Section>

      <Section title="Your library" gapTop={28}>
        <div style={{ padding: '0 16px' }}>
          <div style={{ background: 'white', borderRadius: 16, padding: '4px 16px', boxShadow: 'var(--shadow-neo)' }}>
            <QuickRow icon={Icon.Heart} label="Your favorites" sub="6 saved workouts" />
            <QuickRow icon={Icon.Clock} label="Your history" sub="Last: kettlebell HIT, 2d ago" />
          </div>
        </div>
      </Section>

      <Section title="Categories" action="See all" gapTop={28}>
        <div style={{
          padding: '0 16px', display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)', gap: 8,
        }}>
          {['Low impact', 'Yoga', 'Strength', 'Stretching', 'Toning', 'HIIT', 'Pilates', 'Boxing'].map(c => (
            <CategoryTile key={c} label={c} />
          ))}
        </div>
      </Section>

      <Section title="Programs" action="See all" gapTop={28}>
        <Rail gap={10}>
          <ProgramCard image="assets/img/program-1.jpg" title="Core strength for back pain" meta="14 classes" inProgress />
          <ProgramCard image="assets/img/program-2.jpg" title="Easy at-home strength building" meta="12 classes" />
          <ProgramCard image="assets/img/program-3.jpg" title="Outdoor cardio starter" meta="8 classes" />
        </Rail>
      </Section>

      <Section title="Challenges" action="See all" gapTop={28}>
        <Rail gap={10}>
          <ChallengeTile image="assets/img/challenge-1.jpg" title="10-day stretching" progress="2 of 10 days" />
          <ChallengeTile image="assets/img/challenge-2.jpg" title="5 yoga techniques" progress="3 of 5 yoga" />
        </Rail>
      </Section>
    </div>
  );
}

// ── Recipes ──────────────────────────────────────────────────
function RecipesScreen() {
  const [filter, setFilter] = React.useState('All');
  const filters = ['All', 'Breakfast', 'Vegetarian', 'Quick', 'High protein', 'GLP-friendly', 'Snacks'];
  return (
    <div style={{ paddingBottom: 60 }}>
      <div style={{ padding: '16px 0 12px' }}>
        <ChipRow chips={filters} active={filter} onChange={setFilter} />
      </div>

      <Section title="Nutrition tools" gapTop={4}>
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <ToolTile icon={Icon.Color} label="Food color lookup" sub="Find out a food's color in seconds" />
          <ToolTile icon={Icon.Cart} label="Grocery list" sub="3 lists · 12 items" />
          <ToolTile icon={Icon.Plate} label="Meal planner" sub="Plan this week's meals" />
        </div>
      </Section>

      <Section title="Breakfast inspiration" action="See all" gapTop={28}>
        <Rail gap={10}>
          <RecipeCard image="assets/img/workout-1.jpg" title="5-ingredient banana muffins" green="19%" />
          <RecipeCard image="assets/img/workout-2.jpg" title="Greek yogurt & granola bowl" green="64%" />
          <RecipeCard image="assets/img/workout-3.jpg" title="Spring salad with strawberries" green="83%" />
          <RecipeCard image="assets/img/workout-4.jpg" title="Salmon & vegetable couscous" green="44%" />
        </Rail>
      </Section>

      <Section title="Trending recipes" action="See all" gapTop={28}>
        <Rail gap={10}>
          <RecipeCard image="assets/img/workout-2.jpg" title="Tacos with chicken & fresh salsa" green="68%" />
          <RecipeCard image="assets/img/workout-4.jpg" title="Shrimp cocktail spread" green="71%" />
          <RecipeCard image="assets/img/workout-1.jpg" title="Balsamic glazed salmon" green="58%" />
          <RecipeCard image="assets/img/workout-3.jpg" title="Crabmeat dip" green="49%" />
        </Rail>
      </Section>

      <Section title="Your library" gapTop={28}>
        <div style={{ padding: '0 16px' }}>
          <div style={{ background: 'white', borderRadius: 16, padding: '4px 16px', boxShadow: 'var(--shadow-neo)' }}>
            <QuickRow icon={Icon.Heart} label="Your favorites" sub="12 saved recipes" />
            <QuickRow icon={Icon.Clock} label="Your history" sub="Last: Greek yogurt bowl, today" />
          </div>
        </div>
      </Section>
    </div>
  );
}

// ── Mindfulness ──────────────────────────────────────────────
function MindfulnessScreen() {
  const [filter, setFilter] = React.useState('Under a minute');
  const filters = ['Under a minute', 'Quick', 'Anytime', 'For sleep', 'Breathing'];

  // Practice card — gradient-blocked, no image
  const Practice = ({ tag, title, dur, gradient }) => (
    <button style={{
      width: 156, height: 156, borderRadius: 18, flexShrink: 0,
      background: gradient, border: 'none', padding: 14, cursor: 'pointer',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      textAlign: 'left', color: 'var(--noom-black)',
    }}>
      <div>
        <div style={{
          fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.06em',
          textTransform: 'uppercase', color: 'rgba(0,0,0,0.55)', fontWeight: 500,
          marginBottom: 8,
        }}>{tag}</div>
        <div style={{
          fontFamily: 'var(--font-serif)', fontSize: 17, lineHeight: '20px',
        }}>{title}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Icon.Headphones size={14} />
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 500 }}>{dur}</span>
      </div>
    </button>
  );

  return (
    <div style={{ paddingBottom: 60 }}>
      <div style={{ padding: '16px 0 12px' }}>
        <ChipRow chips={filters} active={filter} onChange={setFilter} />
      </div>

      <Section title="Under a minute" gapTop={4}>
        <Rail gap={10}>
          <Practice tag="Breath" title="A minute of calm" dur="1 min"
            gradient="linear-gradient(135deg, #b4e0d8 0%, #6cc1b6 100%)" />
          <Practice tag="Calm" title="4-5-6 breath" dur="3 min"
            gradient="linear-gradient(135deg, #c8e3b1 0%, #a9d15a 100%)" />
          <Practice tag="Focus" title="One-breath reset" dur="45 sec"
            gradient="linear-gradient(135deg, #f3ebde 0%, #f6cf03 60%)" />
        </Rail>
      </Section>

      <Section title="Calming down quickly" gapTop={28}>
        <Rail gap={10}>
          <Practice tag="Box breath" title="Box breath" dur="3 min"
            gradient="linear-gradient(135deg, #b4e0d8 0%, #05727a 100%)" />
          <Practice tag="Visualize" title="Lakeside calm" dur="5 min"
            gradient="linear-gradient(135deg, #c2dde4 0%, #6cc1b6 100%)" />
          <Practice tag="Scan" title="Quick body scan" dur="4 min"
            gradient="linear-gradient(135deg, #f2aacd 0%, #fb513b 100%)" />
        </Rail>
      </Section>

      <Section title="Mental wellness tools" gapTop={28}>
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <ToolTile icon={Icon.Note} label="Prompted journaling" sub="Today: One small win" />
          <ToolTile icon={Icon.Sparkle} label="Reframe negative thoughts" sub="Guided exercise" />
          <ToolTile icon={Icon.Heart} label="Find a gratitude moment" sub="60-second prompt" />
        </div>
      </Section>

      <Section title="Falling asleep" action="See all" gapTop={28}>
        <Rail gap={10}>
          <Practice tag="Sleep" title="Wind-down breath" dur="10 min"
            gradient="linear-gradient(135deg, #15333d 0%, #05727a 100%)" />
          <Practice tag="Story" title="Quiet beach" dur="15 min"
            gradient="linear-gradient(135deg, #10262e 0%, #15333d 100%)" />
        </Rail>
      </Section>
    </div>
  );
}

// ── Lessons (Saved) ──────────────────────────────────────────
function LessonsScreen() {
  const lessons = [
    { title: "Today's lesson: The thought–feeling–action loop", day: 'Day 14', read: 'New · 4 min', new: true },
    { title: "Noom's color system with examples", day: 'Day 3', read: 'Saved · 3 min' },
    { title: "Noom's portion size guide", day: 'Day 5', read: 'Saved · 2 min' },
    { title: 'Adjusting your calorie goal', day: 'Day 8', read: 'Saved · 5 min', note: 'Keep adding by tapping the bookmark in your daily lessons.' },
    { title: 'Why we eat past full', day: 'Day 11', read: 'Saved · 4 min' },
    { title: 'The myth of willpower', day: 'Day 12', read: 'Saved · 3 min' },
  ];
  return (
    <div style={{ paddingBottom: 60, padding: '8px 0 60px' }}>
      <div style={{
        padding: '14px 16px 4px',
        fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--fg-tertiary)',
      }}>Lessons you've saved with the bookmark icon</div>

      {lessons.map((l, i) => (
        <button key={i} style={{
          display: 'flex', alignItems: 'flex-start', gap: 12,
          padding: '14px 16px', width: '100%', background: 'none', border: 'none',
          borderTop: i === 0 ? '1px solid rgba(25,23,23,0.06)' : 'none',
          borderBottom: '1px solid rgba(25,23,23,0.06)',
          cursor: 'pointer', textAlign: 'left',
        }}>
          {l.new ? (
            <div style={{
              width: 44, height: 44, borderRadius: 12, flexShrink: 0,
              background: 'var(--noom-lagoon)', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon.DiamondFill size={20} color="white" />
            </div>
          ) : (
            <div style={{
              width: 44, height: 44, borderRadius: 12, flexShrink: 0,
              background: 'rgba(25,23,23,0.04)', color: 'var(--noom-black)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon.Bookmark size={18} filled />
            </div>
          )}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.06em',
              textTransform: 'uppercase', color: 'var(--noom-lagoon)', fontWeight: 500,
              marginBottom: 4,
            }}>{l.day}</div>
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
              color: 'var(--noom-black)', lineHeight: '20px',
            }}>{l.title}</div>
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: 12,
              color: 'var(--fg-tertiary)', marginTop: 4,
            }}>{l.read}</div>
            {l.note && (
              <div style={{
                fontFamily: 'var(--font-sans)', fontSize: 11,
                color: 'var(--fg-tertiary)', marginTop: 6, fontStyle: 'italic',
              }}>{l.note}</div>
            )}
          </div>
          <Icon.ChevronRight size={18} />
        </button>
      ))}
    </div>
  );
}

// ── Library overlay sheet ────────────────────────────────────
function LibraryOverlay({ open, onClose }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 50,
      background: 'rgba(0,0,0,0.4)',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--noom-off-white)', borderTopLeftRadius: 28, borderTopRightRadius: 28,
        padding: '8px 0 32px', maxHeight: '85%', overflowY: 'auto',
        boxShadow: '0 -8px 32px rgba(0,0,0,0.18)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
          <div style={{ width: 36, height: 4, background: 'rgba(0,0,0,0.18)', borderRadius: 999 }} />
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '6px 20px 14px',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-serif)', fontSize: 26, lineHeight: '32px',
            margin: 0, letterSpacing: '-0.005em',
          }}>Your library</h2>
          <button onClick={onClose} style={{
            width: 36, height: 36, borderRadius: 999, border: 'none',
            background: 'rgba(25,23,23,0.06)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon.Close size={18} />
          </button>
        </div>

        <div style={{ padding: '0 20px' }}>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10,
          }}>
            {[
              { label: 'Saved lessons', count: '3 saved', color: '#e5f0f1', icon: Icon.Lesson },
              { label: 'Saved recipes', count: '12 saved', color: '#e8f3ec', icon: Icon.Plate },
              { label: 'Saved workouts', count: '6 saved', color: '#fce8d8', icon: Icon.Flame },
              { label: 'Saved mindfulness', count: '4 saved', color: '#f4e4ed', icon: Icon.Headphones },
            ].map((s, i) => {
              const I = s.icon;
              return (
                <button key={i} style={{
                  background: s.color, padding: 16, borderRadius: 16, border: 'none',
                  textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column',
                  gap: 22, minHeight: 110,
                }}>
                  <I size={22} />
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
                      color: 'var(--noom-black)',
                    }}>{s.label}</div>
                    <div style={{
                      fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--fg-tertiary)',
                      marginTop: 2,
                    }}>{s.count}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ padding: '24px 20px 0' }}>
          <div style={{
            background: 'white', borderRadius: 16, padding: '4px 16px',
            boxShadow: 'var(--shadow-neo)',
          }}>
            <QuickRow icon={Icon.Clock} label="Recently viewed" sub="27 items" />
            <QuickRow icon={Icon.Heart} label="All favorites" sub="14 items" />
            <QuickRow icon={Icon.Note} label="Your notes" sub="2 journal entries" />
          </div>
        </div>

        <div style={{ padding: '20px 20px 0' }}>
          <div style={{
            fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'var(--fg-tertiary)', fontWeight: 500,
            marginBottom: 10,
          }}>Recently viewed</div>
          <Rail gap={10} padX={0}>
            <VideoCard image="assets/img/hero-yoga.jpg" duration="20 min" title="Morning vinyasa yoga" />
            <RecipeCard image="assets/img/workout-2.jpg" title="Greek yogurt & granola bowl" green="64%" />
            <VideoCard image="assets/img/program-1.jpg" duration="18 min" title="Kettlebell strength HIT" />
          </Rail>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  WorkoutsScreen, RecipesScreen, MindfulnessScreen, LessonsScreen, LibraryOverlay,
});
