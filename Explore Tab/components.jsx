// Atomic components for the Explore prototype.
// All sizes match the Figma 375 baseline; spacing in 4-pt grid.

const { useState, useRef, useEffect } = React;

// ─────────────────────────────────────────────────────────────
// Section header — title + optional "See all"
// ─────────────────────────────────────────────────────────────
function Section({ title, eyebrow, action, onAction, children, padX = 16, gapTop = 24 }) {
  return (
    <section style={{ marginTop: gapTop }}>
      {(title || eyebrow) && (
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          padding: `0 ${padX}px`, marginBottom: 12,
        }}>
          <div>
            {eyebrow && (
              <div style={{
                fontFamily: 'var(--font-accent)', fontSize: 11, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: 'var(--noom-lagoon)', fontWeight: 500, marginBottom: 4,
              }}>{eyebrow}</div>
            )}
            {title && (
              <h2 style={{
                fontFamily: 'var(--font-serif)', fontSize: 22, lineHeight: '28px',
                margin: 0, letterSpacing: '-0.005em', color: 'var(--noom-black)',
              }}>{title}</h2>
            )}
          </div>
          {action && (
            <button onClick={onAction} style={{
              background: 'none', border: 'none', padding: '4px 0', cursor: 'pointer',
              fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
              color: 'var(--noom-lagoon)',
            }}>{action}</button>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Horizontal rail — scrollable strip of cards
// ─────────────────────────────────────────────────────────────
function Rail({ children, gap = 12, padX = 16 }) {
  return (
    <div style={{
      display: 'flex', gap, overflowX: 'auto', overflowY: 'visible',
      padding: `4px ${padX}px 4px`,
      scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch',
    }}>
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Search bar (touch target 48)
// ─────────────────────────────────────────────────────────────
function SearchBar({ placeholder = 'Search' }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      height: 48, padding: '0 14px', borderRadius: 12,
      background: 'rgba(25,23,23,0.05)', color: 'var(--fg-tertiary)',
    }}>
      <Icon.Search size={20} stroke={1.8} />
      <span style={{
        fontFamily: 'var(--font-sans)', fontSize: 16, color: 'var(--fg-tertiary)',
      }}>{placeholder}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Tab bar — underlined active state
// ─────────────────────────────────────────────────────────────
function TabBar({ tabs, active, onChange }) {
  const ref = useRef(null);
  return (
    <div ref={ref} style={{
      display: 'flex', gap: 24, padding: '4px 16px 0',
      borderBottom: '1px solid rgba(25,23,23,0.08)',
      overflowX: 'auto', scrollbarWidth: 'none',
    }}>
      {tabs.map(t => {
        const isActive = t.id === active;
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            background: 'none', border: 'none', padding: '10px 0 14px',
            cursor: 'pointer', position: 'relative', whiteSpace: 'nowrap',
            fontFamily: 'var(--font-sans)', fontSize: 15,
            fontWeight: isActive ? 600 : 500,
            color: isActive ? 'var(--noom-black)' : 'var(--fg-tertiary)',
          }}>
            {t.label}
            {isActive && (
              <span style={{
                position: 'absolute', left: 0, right: 0, bottom: -1, height: 2,
                background: 'var(--noom-black)', borderRadius: 2,
              }} />
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Filter chip row (for category screens)
// ─────────────────────────────────────────────────────────────
function ChipRow({ chips, active, onChange, padX = 16 }) {
  return (
    <div style={{
      display: 'flex', gap: 8, overflowX: 'auto',
      padding: `0 ${padX}px`, scrollbarWidth: 'none',
    }}>
      {chips.map(c => {
        const isActive = c === active;
        return (
          <button key={c} onClick={() => onChange && onChange(c)} style={{
            border: isActive ? 'none' : '1px solid rgba(25,23,23,0.12)',
            background: isActive ? 'var(--noom-black)' : 'transparent',
            color: isActive ? 'white' : 'var(--noom-black)',
            padding: '8px 14px', borderRadius: 999, whiteSpace: 'nowrap',
            fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
            cursor: 'pointer',
          }}>{c}</button>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Tool tile — quick-access for directed users
// Compact (icon + label) or Standard (larger, with subtitle)
// ─────────────────────────────────────────────────────────────
function ToolTile({ icon: I, label, sub, color = 'var(--noom-lagoon)', bg, variant = 'standard' }) {
  if (variant === 'compact') {
    return (
      <button style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        background: 'none', border: 'none', cursor: 'pointer',
        padding: 0, minWidth: 72,
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 18,
          background: bg || 'white', color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-neo)',
        }}>
          <I size={26} />
        </div>
        <span style={{
          fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 500,
          lineHeight: '16px', color: 'var(--noom-black)', textAlign: 'center',
          maxWidth: 72,
        }}>{label}</span>
      </button>
    );
  }
  return (
    <button style={{
      display: 'flex', alignItems: 'center', gap: 12,
      background: bg || 'white', border: 'none', cursor: 'pointer',
      padding: '14px 14px', borderRadius: 16, textAlign: 'left',
      boxShadow: 'var(--shadow-neo)', width: '100%',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12, color,
        background: 'rgba(5,114,122,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <I size={24} />
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
          color: 'var(--noom-black)', lineHeight: '20px',
        }}>{label}</div>
        {sub && (
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12,
            color: 'var(--fg-tertiary)', lineHeight: '16px', marginTop: 2,
          }}>{sub}</div>
        )}
      </div>
      <Icon.ChevronRight size={18} />
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Video card — small (vertical) and large (full)
// ─────────────────────────────────────────────────────────────
function VideoCard({ image, duration, title, sub, width = 156, large = false }) {
  const h = large ? 200 : 156;
  return (
    <button style={{
      background: 'none', border: 'none', padding: 0, cursor: 'pointer',
      display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left',
      width, flexShrink: 0,
    }}>
      <div style={{
        position: 'relative', width, height: h, borderRadius: 14,
        backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center',
        overflow: 'hidden',
      }}>
        {/* protection gradient bottom-left for tag */}
        <div style={{
          position: 'absolute', left: 8, bottom: 8,
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)',
          color: 'white', padding: '4px 8px', borderRadius: 999,
          display: 'flex', alignItems: 'center', gap: 4,
          fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 500,
        }}>
          <Icon.Play size={9} />
          <span>{duration}</span>
        </div>
      </div>
      <div>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: large ? 16 : 14,
          fontWeight: 500, lineHeight: large ? '22px' : '18px',
          color: 'var(--noom-black)',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>{title}</div>
        {sub && (
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12,
            color: 'var(--fg-tertiary)', marginTop: 2,
          }}>{sub}</div>
        )}
      </div>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Recipe card — square image, title + sub
// ─────────────────────────────────────────────────────────────
function RecipeCard({ image, title, green, width = 156 }) {
  return (
    <button style={{
      background: 'none', border: 'none', padding: 0, cursor: 'pointer',
      display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'left',
      width, flexShrink: 0,
    }}>
      <div style={{
        position: 'relative', width, height: width, borderRadius: 14,
        backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 8, right: 8,
          width: 32, height: 32, borderRadius: 999,
          background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--noom-black)',
        }}>
          <Icon.Bookmark size={16} />
        </div>
      </div>
      <div>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
          color: 'var(--noom-black)', lineHeight: '18px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{title}</div>
        {green && (
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12, marginTop: 4,
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: 999,
              background: 'var(--noom-sprout)',
            }} />
            <span style={{ color: 'var(--fg-secondary)' }}>{green} green</span>
          </div>
        )}
      </div>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Program card — image with overlaid title and meta
// ─────────────────────────────────────────────────────────────
function ProgramCard({ image, title, meta, inProgress, width = 168 }) {
  return (
    <button style={{
      background: 'none', border: 'none', padding: 0, cursor: 'pointer',
      width, flexShrink: 0, position: 'relative',
      borderRadius: 18, overflow: 'hidden',
      backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center',
      height: 240, textAlign: 'left', display: 'flex', flexDirection: 'column',
      justifyContent: 'flex-end',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 60%)',
      }} />
      {inProgress && (
        <span style={{
          position: 'absolute', top: 10, left: 10,
          padding: '4px 8px', borderRadius: 999,
          background: 'var(--noom-lagoon)', color: 'white',
          fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.06em',
          textTransform: 'uppercase', fontWeight: 500,
        }}>In progress</span>
      )}
      <div style={{ position: 'relative', padding: '12px 14px', color: 'white' }}>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
          lineHeight: '18px',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{title}</div>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 11, opacity: 0.85, marginTop: 4,
        }}>{meta}</div>
      </div>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Challenge tile — wide horizontal w/ image
// ─────────────────────────────────────────────────────────────
function ChallengeTile({ image, title, meta, progress, width = 280 }) {
  return (
    <button style={{
      background: 'white', border: 'none', padding: 0, cursor: 'pointer',
      width, flexShrink: 0, height: 180,
      borderRadius: 18, overflow: 'hidden', display: 'flex',
      boxShadow: 'var(--shadow-neo)', textAlign: 'left',
    }}>
      <div style={{
        width: 120, flexShrink: 0,
        backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center',
      }} />
      <div style={{ flex: 1, padding: '14px 14px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-accent)', fontSize: 10, letterSpacing: '0.06em',
            textTransform: 'uppercase', color: 'var(--noom-lagoon)', fontWeight: 500,
            marginBottom: 6,
          }}>Challenge</div>
          <div style={{
            fontFamily: 'var(--font-serif)', fontSize: 18, lineHeight: '22px',
            color: 'var(--noom-black)',
          }}>{title}</div>
        </div>
        <div>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--fg-tertiary)',
            marginBottom: 6,
          }}>{progress}</div>
          <div style={{ height: 4, background: 'rgba(25,23,23,0.08)', borderRadius: 999 }}>
            <div style={{
              height: 4, width: `${(parseFloat(progress) / parseFloat(progress.split('of')[1]) * 100) || 60}%`,
              background: 'var(--noom-lagoon)', borderRadius: 999,
            }} />
          </div>
        </div>
      </div>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Quick row — used for "Your favorites / Your history" links
// ─────────────────────────────────────────────────────────────
function QuickRow({ icon: I, label, sub, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '14px 0', width: '100%', background: 'none', border: 'none',
      borderBottom: '1px solid rgba(25,23,23,0.06)', cursor: 'pointer', textAlign: 'left',
    }}>
      <I size={20} />
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
          color: 'var(--noom-black)',
        }}>{label}</div>
        {sub && (
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: 12,
            color: 'var(--fg-tertiary)', marginTop: 2,
          }}>{sub}</div>
        )}
      </div>
      <Icon.ChevronRight size={18} />
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Category tile — used in Workouts category grid
// ─────────────────────────────────────────────────────────────
function CategoryTile({ label, bg = 'rgba(25,23,23,0.04)' }) {
  return (
    <button style={{
      padding: '12px 14px', borderRadius: 12,
      background: bg, border: '1px solid rgba(25,23,23,0.06)',
      fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 500,
      color: 'var(--noom-black)', cursor: 'pointer', textAlign: 'left',
    }}>{label}</button>
  );
}

Object.assign(window, {
  Section, Rail, SearchBar, TabBar, ChipRow, ToolTile, VideoCard,
  RecipeCard, ProgramCard, ChallengeTile, QuickRow, CategoryTile,
});
