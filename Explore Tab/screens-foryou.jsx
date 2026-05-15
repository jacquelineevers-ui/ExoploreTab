// For You hub — the cream-colored editorial entry for Explore.

const { useState: useState_FY } = React;

// ── Hero variants ─────────────────────────────────────────────
function HeroEditorial({ time = 'afternoon' }) {
  const moments = {
    morning: { eyebrow: 'New for you today', kicker: 'Start your morning', title: 'A 5-min stretch to wake up your body', meta: '5 min · Class · Stretching', img: 'assets/img/yoga-3.jpg' },
    afternoon: { eyebrow: 'New for you today', kicker: 'Beat the afternoon slump', title: 'A 10-min reset, no equipment needed', meta: '10 min · Class · Low impact', img: 'assets/img/hero-yoga.jpg' },
    evening: { eyebrow: 'New for you today', kicker: 'Wind down for tonight', title: 'A breath-led meditation for sleep', meta: '8 min · Audio · Sleep', img: 'assets/img/yoga-4.jpg' },
  };
  const m = moments[time] || moments.afternoon;
  return (
    <div style={{ padding: '0 16px' }}>
      <div style={{
        borderRadius: 24, overflow: 'hidden', background: 'white',
        boxShadow: 'var(--shadow-neo)',
      }}>
        <div style={{
          position: 'relative', height: 220,
          backgroundImage: `url(${m.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
        }}>
          <div style={{
            position: 'absolute', left: 14, top: 14, display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 10px', borderRadius: 999,
            background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(14px)',
            color: 'var(--noom-lagoon)', fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.08em',
            textTransform: 'uppercase', fontWeight: 500,
          }}>
            <Icon.Sparkle size={11} />
            <span>{m.eyebrow}</span>
          </div>
          <button style={{
            position: 'absolute', right: 14, bottom: -22,
            width: 56, height: 56, borderRadius: '50%',
            background: 'var(--noom-lagoon)', border: 'none', cursor: 'pointer',
            color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 16px rgba(5,114,122,0.32)',
          }} aria-label="Play">
            <Icon.Play size={18} />
          </button>
        </div>
        <div style={{ padding: '20px 18px 18px' }}>
          <div style={{
            fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'var(--noom-lagoon)', fontWeight: 500,
            marginBottom: 8,
          }}>{m.kicker}</div>
          <h1 style={{
            fontFamily: 'var(--font-serif)', fontSize: 24, lineHeight: '30px',
            margin: 0, letterSpacing: '-0.005em', textWrap: 'pretty', fontWeight: 400,
            color: 'var(--noom-black)', maxWidth: '85%',
          }}>{m.title}</h1>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, marginTop: 14,
            fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--fg-tertiary)',
          }}>
            <Icon.Clock size={14} />
            <span>{m.meta}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroContinue() {
  return (
    <div style={{ padding: '0 16px' }}>
      <div style={{ marginBottom: 8 }}>
        <div style={{
          fontFamily: 'var(--font-accent)', fontSize: 11, letterSpacing: '0.08em',
          textTransform: 'uppercase', color: 'var(--noom-lagoon)', fontWeight: 500,
        }}>Pick up where you left off</div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        {[
          { img: 'assets/img/hero-yoga.jpg', tag: 'Day 3 of 7', title: 'Morning vinyasa', meta: '12 min left' },
          { img: 'assets/img/program-3.jpg', tag: 'Lesson', title: "Today's lesson", meta: '4 min read' },
        ].map((c, i) => (
          <button key={i} style={{
            flex: 1, height: 200, borderRadius: 20, position: 'relative', overflow: 'hidden',
            background: '#222', border: 'none', cursor: 'pointer',
            backgroundImage: `url(${c.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
            textAlign: 'left', padding: 0,
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 55%)',
            }} />
            <div style={{ position: 'absolute', left: 12, top: 12 }}>
              <span style={{
                padding: '4px 8px', borderRadius: 999,
                background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)',
                color: 'white', fontFamily: 'var(--font-accent)', fontSize: 9, letterSpacing: '0.06em',
                textTransform: 'uppercase', fontWeight: 500,
              }}>{c.tag}</span>
            </div>
            <div style={{ position: 'absolute', left: 12, right: 12, bottom: 12, color: 'white' }}>
              <div style={{
                fontFamily: 'var(--font-serif)', fontSize: 18, lineHeight: '22px',
              }}>{c.title}</div>
              <div style={{
                fontFamily: 'var(--font-sans)', fontSize: 11, opacity: 0.85, marginTop: 4,
              }}>{c.meta}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function HeroCoach() {
  return (
    <div style={{ padding: '0 16px' }}>
      <div style={{
        position: 'relative', borderRadius: 24, padding: 22, overflow: 'hidden',
        background: 'linear-gradient(135deg, #f3ebde 0%, #ead9c2 100%)',
      }}>
        <div style={{
          position: 'absolute', right: -30, top: -40,
          width: 180, height: 180, borderRadius: '50%',
          background: 'rgba(5,114,122,0.08)',
        }} />
        <div style={{
          fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.08em',
          textTransform: 'uppercase', color: 'var(--noom-lagoon)', fontWeight: 500,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <Icon.DiamondFill size={11} color="var(--noom-lagoon)" />
          <span>A note from your coach</span>
        </div>
        <p style={{
          fontFamily: 'var(--font-serif)', fontSize: 22, lineHeight: '28px',
          color: 'var(--noom-black)', margin: '12px 0 16px', letterSpacing: '-0.005em',
          textWrap: 'pretty',
        }}>
          "You showed up four times this week. That's the streak — not the scale.
          Today, try something gentle."
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button style={{
            background: 'var(--noom-black)', color: 'white', border: 'none',
            padding: '10px 16px', borderRadius: 999, fontFamily: 'var(--font-sans)',
            fontSize: 14, fontWeight: 500, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <Icon.Headphones size={16} />
            <span>Listen · 2 min</span>
          </button>
          <span style={{
            fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--fg-secondary)',
          }}>— Coach Maya</span>
        </div>
      </div>
    </div>
  );
}

// ── Tools quick-access ───────────────────────────────────────
function ToolsRow({ variant = 'compact' }) {
  const tools = [
    { icon: Icon.Color, label: 'Color lookup', bg: '#f8f1e3' },
    { icon: Icon.Cart, label: 'Grocery list', bg: '#e8f3ec' },
    { icon: Icon.Plate, label: 'Meal planner', bg: '#e5f0f1' },
    { icon: Icon.Target, label: 'Calorie goal', bg: '#fce8d8' },
  ];
  if (variant === 'list') {
    return (
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {tools.map((t, i) => (
          <ToolTile key={i} icon={t.icon} label={t.label} sub="Tap to open" variant="standard" />
        ))}
      </div>
    );
  }
  return (
    <div style={{
      padding: '14px 12px', margin: '0 16px', borderRadius: 20,
      background: 'white', boxShadow: 'var(--shadow-neo)',
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4,
    }}>
      {tools.map((t, i) => (
        <ToolTile key={i} icon={t.icon} label={t.label} bg={t.bg} variant="compact" />
      ))}
    </div>
  );
}

// ── Today's lesson card ───────────────────────────────────────
function TodaysLesson() {
  return (
    <div style={{ padding: '0 16px' }}>
      <button style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '16px',
        width: '100%', background: 'white', border: 'none',
        borderRadius: 20, boxShadow: 'var(--shadow-neo)', cursor: 'pointer',
        textAlign: 'left',
      }}>
        <div style={{
          width: 76, height: 76, borderRadius: 16, flexShrink: 0,
          background: 'var(--noom-lagoon)', color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <Icon.DiamondFill size={32} color="white" />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'var(--noom-lagoon)', fontWeight: 500,
            marginBottom: 4,
          }}>Today's lesson · Day 14</div>
          <div style={{
            fontFamily: 'var(--font-serif)', fontSize: 18, lineHeight: '22px',
            color: 'var(--noom-black)',
          }}>The thought–feeling–action loop</div>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--fg-tertiary)',
            marginTop: 4,
          }}>4 min read</div>
        </div>
        <Icon.ChevronRight size={20} />
      </button>
    </div>
  );
}

// ── Promo (From Noom) — clearly labeled, not aggressive ───────
function PromoRow() {
  const promos = [
    { eyebrow: 'GLP-1 program', title: 'Curious about Noom Med?', sub: 'See if you qualify', accent: 'var(--noom-lagoon)' },
    { eyebrow: 'Daily supplement', title: 'Noom Daily Multi', sub: 'Built for the way you eat', accent: 'var(--noom-pumpkin)' },
  ];
  return (
    <div style={{
      padding: '0 16px', display: 'flex', gap: 10,
    }}>
      {promos.map((p, i) => (
        <button key={i} style={{
          flex: 1, padding: '14px', background: 'white', border: '1px solid rgba(25,23,23,0.06)',
          borderRadius: 16, cursor: 'pointer', textAlign: 'left',
        }}>
          <div style={{
            fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: p.accent, fontWeight: 500,
          }}>{p.eyebrow}</div>
          <div style={{
            fontFamily: 'var(--font-serif)', fontSize: 16, lineHeight: '20px',
            color: 'var(--noom-black)', marginTop: 6,
          }}>{p.title}</div>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--fg-tertiary)',
            marginTop: 4,
          }}>{p.sub} →</div>
        </button>
      ))}
    </div>
  );
}

// ── Main For You screen ───────────────────────────────────────
function ForYouScreen({ tweaks, onOpenLibrary, onSwitchTab }) {
  const hero = tweaks.hero || 'editorial';
  const tools = tweaks.tools || 'compact';
  const density = tweaks.density || 'standard';
  const time = tweaks.time || 'afternoon';
  const showContinue = tweaks.continue !== false;

  const gap = density === 'dense' ? 18 : density === 'airy' ? 32 : 26;

  return (
    <div style={{ paddingBottom: 60 }}>
      {/* Hero */}
      <div style={{ marginTop: 16 }}>
        {hero === 'editorial' && <HeroEditorial time={time} />}
        {hero === 'continue' && <HeroContinue />}
        {hero === 'coach' && <HeroCoach />}
      </div>

      {/* Tools — directed users */}
      <Section eyebrow="Tools" title="Your Noom toolkit" gapTop={gap}>
        <ToolsRow variant={tools} />
      </Section>

      {/* Continue strip if not already shown as hero */}
      {showContinue && hero !== 'continue' && (
        <Section title="Pick up where you left off" gapTop={gap}>
          <Rail gap={10}>
            <VideoCard image="assets/img/hero-yoga.jpg" duration="12 min left"
              title="Morning vinyasa yoga" sub="Day 3 of 7 · Yoga for beginners" width={220} />
            <VideoCard image="assets/img/program-3.jpg" duration="Resume"
              title="Stretching for back pain" sub="Day 1 of 10" width={220} />
            <VideoCard image="assets/img/workout-3.jpg" duration="Save"
              title="Reading: Why we eat past full" sub="Halfway through" width={220} />
          </Rail>
        </Section>
      )}

      {/* Today's lesson */}
      <div style={{ marginTop: gap }}>
        <TodaysLesson />
      </div>

      {/* Trending workouts */}
      <Section title="Trending workouts" action="See all" onAction={() => onSwitchTab('workouts')} gapTop={gap}>
        <Rail gap={10}>
          <VideoCard image="assets/img/program-1.jpg" duration="18 min" title="Kettlebell strength HIT" sub="Beginner · Strength" />
          <VideoCard image="assets/img/program-2.jpg" duration="22 min" title="High cardio dance at home" sub="All levels · Cardio" />
          <VideoCard image="assets/img/program-3.jpg" duration="15 min" title="Easy lakeside stretch" sub="Outdoor · Stretching" />
          <VideoCard image="assets/img/workout-3.jpg" duration="12 min" title="Quick core for back support" sub="Beginner · Core" />
        </Rail>
      </Section>

      {/* Trending recipes */}
      <Section title="Trending recipes" action="See all" onAction={() => onSwitchTab('recipes')} gapTop={gap}>
        <Rail gap={10}>
          <RecipeCard image="assets/img/workout-1.jpg" title="Salmon & vegetable couscous" green="44%" />
          <RecipeCard image="assets/img/workout-2.jpg" title="Tacos with chicken & fresh salsa" green="68%" />
          <RecipeCard image="assets/img/workout-3.jpg" title="Greek yogurt & granola bowl" green="64%" />
          <RecipeCard image="assets/img/workout-4.jpg" title="5-ingredient banana muffins" green="19%" />
        </Rail>
      </Section>

      {/* Mindfulness moments */}
      <Section title="Quick mindfulness" action="See all" onAction={() => onSwitchTab('mindfulness')} gapTop={gap}>
        <Rail gap={10}>
          <VideoCard image="assets/img/hero-yoga.jpg" duration="1 min" title="A minute of calm" sub="Breath" width={220} large />
          <VideoCard image="assets/img/yoga-3.jpg" duration="5 min" title="Box breath for focus" sub="Stress" width={220} large />
          <VideoCard image="assets/img/yoga-4.jpg" duration="8 min" title="Gratitude check-in" sub="Reflection" width={220} large />
        </Rail>
      </Section>

      {/* Challenges */}
      <Section title="Join a challenge" gapTop={gap}>
        <Rail gap={10}>
          <ChallengeTile image="assets/img/challenge-1.jpg" title="10-day stretching" progress="2 of 10 days" />
          <ChallengeTile image="assets/img/challenge-2.jpg" title="5 yoga techniques" progress="3 of 5 yoga" />
        </Rail>
      </Section>

      {/* From Noom — clearly demoted */}
      <Section title="From Noom" gapTop={gap}>
        <PromoRow />
      </Section>

      {/* Saved library entry */}
      <div style={{ padding: '0 16px', marginTop: gap }}>
        <div style={{
          background: 'white', borderRadius: 20, padding: '4px 16px',
          boxShadow: 'var(--shadow-neo)',
        }}>
          <QuickRow icon={Icon.Bookmark} label="Your saved library"
            sub="14 saved · 27 in history" onClick={onOpenLibrary} />
          <QuickRow icon={Icon.Lesson} label="Saved lessons"
            sub="3 in your library" onClick={onOpenLibrary} />
        </div>
      </div>
    </div>
  );
}

window.ForYouScreen = ForYouScreen;
