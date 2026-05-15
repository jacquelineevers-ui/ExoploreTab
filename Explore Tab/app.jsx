// Main Explore app — header, search, tabs, screen routing, tweaks.

const { useState, useEffect } = React;

// Editable defaults that persist via the host's __edit_mode_set_keys protocol.
const DEFAULTS = /*EDITMODE-BEGIN*/{
  "hero": "editorial",
  "tools": "compact",
  "time": "afternoon",
  "density": "standard",
  "continue": true,
  "tabStyle": "underline",
  "surface": "cream"
}/*EDITMODE-END*/;

const TABS = [
  { id: 'foryou', label: 'For you' },
  { id: 'workouts', label: 'Workouts' },
  { id: 'recipes', label: 'Recipes' },
  { id: 'mindfulness', label: 'Mindfulness' },
  { id: 'lessons', label: 'Lessons' },
];

function ExploreApp() {
  const [tab, setTab] = useState('foryou');
  const [t, setTweak] = useTweaks(DEFAULTS);
  const [libraryOpen, setLibraryOpen] = useState(false);

  // Cream for For You, white for category pages by default
  const isForYou = tab === 'foryou';
  const surfaceMode = t.surface || 'cream';
  const bg = isForYou
    ? (surfaceMode === 'white' ? 'white' : 'var(--noom-off-white)')
    : (surfaceMode === 'cream' ? 'var(--noom-off-white)' : 'white');

  return (
    <div style={{
      position: 'absolute', inset: 0, background: bg,
      fontFamily: 'var(--font-sans)', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, overflowY: 'auto', overflowX: 'hidden',
      }} data-screen-label={`Explore · ${TABS.find(x => x.id === tab)?.label}`}>
      {/* Sticky header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 10,
        background: bg + 'cc', backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        paddingTop: 62, /* leave room for iOS status bar */
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '4px 16px 8px',
        }}>
          <h1 style={{
            fontFamily: 'var(--font-serif)', fontSize: 28, lineHeight: '32px',
            margin: 0, letterSpacing: '-0.005em', color: 'var(--noom-black)',
          }}>Explore</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={() => setLibraryOpen(true)} style={{
              width: 40, height: 40, borderRadius: 999, border: 'none',
              background: 'rgba(25,23,23,0.04)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--noom-black)',
            }} aria-label="Open your library">
              <Icon.Bookmark size={20} />
            </button>
          </div>
        </div>

        <div style={{ padding: '0 16px 12px' }}>
          <SearchBar placeholder={
            tab === 'workouts' ? 'Search classes, programs, challenges'
            : tab === 'recipes' ? 'Search recipes & tools'
            : tab === 'mindfulness' ? 'Search practices'
            : tab === 'lessons' ? 'Search saved lessons'
            : 'Search recipes, workouts, lessons'
          } />
        </div>

        <TabBar tabs={TABS} active={tab} onChange={setTab} />
      </div>

      {/* Routed screen */}
      {tab === 'foryou' && (
        <ForYouScreen tweaks={t} onOpenLibrary={() => setLibraryOpen(true)} onSwitchTab={setTab} />
      )}
      {tab === 'workouts' && <WorkoutsScreen />}
      {tab === 'recipes' && <RecipesScreen />}
      {tab === 'mindfulness' && <MindfulnessScreen />}
      {tab === 'lessons' && <LessonsScreen />}
      </div>{/* /scrollable */}

      {/* Library overlay — positioned against the device viewport */}
      <LibraryOverlay open={libraryOpen} onClose={() => setLibraryOpen(false)} />

      {/* Tweaks panel */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="For You hero" />
        <TweakRadio label="Hero style" value={t.hero} onChange={v => setTweak('hero', v)}
          options={[
            { value: 'editorial', label: 'Editorial' },
            { value: 'continue', label: 'Continue' },
            { value: 'coach', label: 'Coach' },
          ]} />
        <TweakRadio label="Time of day" value={t.time} onChange={v => setTweak('time', v)}
          options={[
            { value: 'morning', label: 'Morning' },
            { value: 'afternoon', label: 'Afternoon' },
            { value: 'evening', label: 'Evening' },
          ]} />
        <TweakToggle label="Pick-up rail" value={t.continue !== false}
          onChange={v => setTweak('continue', v)} />

        <TweakSection label="Layout" />
        <TweakRadio label="Tools" value={t.tools} onChange={v => setTweak('tools', v)}
          options={[
            { value: 'compact', label: 'Icon row' },
            { value: 'list', label: 'List' },
          ]} />
        <TweakRadio label="Surface" value={t.surface} onChange={v => setTweak('surface', v)}
          options={[
            { value: 'cream', label: 'Cream' },
            { value: 'white', label: 'White' },
          ]} />
        <TweakRadio label="Density" value={t.density} onChange={v => setTweak('density', v)}
          options={[
            { value: 'dense', label: 'Dense' },
            { value: 'standard', label: 'Std' },
            { value: 'airy', label: 'Airy' },
          ]} />
      </TweaksPanel>
    </div>
  );
}

function Root() {
  return (
    <div style={{
      width: '100vw', height: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--noom-blackberry)',
    }}>
      <IOSDevice width={402} height={874}>
        <ExploreApp />
      </IOSDevice>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Root />);
