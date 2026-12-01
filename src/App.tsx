import { useEffect, useRef, useState } from 'react';
import { SignIn, SignUp, UserButton } from '@clerk/react';
import type { Card, ReadState, SavedReading } from './types';
import { CardDetail } from './components/CardDetail';
import { ChartTab } from './components/ChartTab';
import { HomeTab } from './components/HomeTab';
import { Icons } from './components/Glyph';
import { JournalTab } from './components/JournalTab';
import { ReadTab } from './components/ReadTab';
import { TRADITIONS, TRADITION_IDS } from './data/traditions';
import { listReadings, loadRead, saveRead } from './lib/storage';
import { exitGuest, startGuest, useAuth } from './lib/useAuth';
import { TraditionProvider } from './lib/tradition';

type Tab = 'home' | 'read' | 'journal' | 'chart';

const TABS: [Tab, string, keyof typeof Icons][] = [
  ['home', 'Home', 'journal'],
  ['read', 'Read', 'read'],
  ['journal', 'Saved', 'journal'],
  ['chart', 'Chart', 'chart'],
];

export default function App() {
  const { isLoaded, isSignedIn, isGuest, getToken } = useAuth();

  const [path, setPath] = useState(window.location.pathname);
  const [tab, setTab] = useState<Tab>('home');
  const [read, setReadState] = useState<ReadState>(loadRead);
  const [infoId, setInfoId] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const [readings, setReadings] = useState<SavedReading[]>([]);
  // Where a reading was opened from, so Read can offer a way back.
  const [backTo, setBackTo] = useState<'home' | 'journal' | null>(null);

  const toastTimer = useRef<number | undefined>(undefined);

  const [authMode, setAuthMode] = useState<'sign-in' | 'sign-up'>(
    window.location.pathname === '/sign-up' ? 'sign-up' : 'sign-in',
  );

  useEffect(() => {
    if (
      isLoaded &&
      !isSignedIn &&
      path !== '/sign-in' &&
      path !== '/sign-up'
    ) {
      window.location.replace('/sign-in');
    }
  }, [isLoaded, isSignedIn, path]);

  useEffect(() => saveRead(read), [read]);

  useEffect(() => {
    if (!isSignedIn) {
      setReadings([]);
      return;
    }

    let cancelled = false;

    void listReadings(getToken)
      .then((items) => {
        if (!cancelled) {
          setReadings(items);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReadings([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [getToken, isSignedIn]);

  if (!isLoaded) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="brand">
            <img
              src="/altartitle.png"
              alt="Altar"
              className="brand-logo"
            />
          </div>

          <p className="muted">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="brand">
            <img
              src="/altartitle.png"
              alt="Altar"
              className="brand-logo"
            />
          </div>

          <p className="auth-subtitle">
            Your personal space for tarot readings and birth charts.
          </p>

          {authMode === 'sign-up' ? (
            <>
              <SignUp routing="path" path="/sign-up" />

              <p className="auth-switch">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    window.history.pushState({}, '', '/sign-in');
                    setPath('/sign-in');
                    setAuthMode('sign-in');
                  }}
                >
                  Sign in
                </button>
              </p>
            </>
          ) : (
            <>
              <SignIn routing="path" path="/sign-in" />

              <p className="auth-switch">
                New to Altar?{' '}
                <button
                  type="button"
                  onClick={() => {
                    window.history.pushState({}, '', '/sign-up');
                    setPath('/sign-up');
                    setAuthMode('sign-up');
                  }}
                >
                  Create an account
                </button>
              </p>
            </>
          )}

          <button
            type="button"
            className="btn"
            style={{ marginTop: 16, width: '100%' }}
            onClick={() => {
              startGuest();
              window.history.replaceState({}, '', '/');
              setPath('/');
            }}
          >
            Try the demo (no sign-in)
          </button>

          <p className="muted" style={{ fontSize: '0.8rem', textAlign: 'center' }}>
            Demo readings and charts are wiped when you exit the demo.
          </p>
        </div>
      </div>
    );
  }

  const T = TRADITIONS[read.tradition];

  const showCard = (c: Card) => setInfoId(c.id);

  const setRead = (fn: (r: ReadState) => ReadState) => {
    setReadState((r) => fn(r));
  };

  const go = (t: Tab) => {
    setTab(t);
    setBackTo(null);
    window.scrollTo(0, 0);
  };

  const toast = (m: string) => {
    setToastMsg(m);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(''), 2200);
  };

  const openSaved = (s: SavedReading) => {
    const from = tab === 'home' || tab === 'journal' ? tab : null;
    const isFree = s.spreadId === 'free';

    setRead((r) => ({
      ...r,
      spread: s.spreadId,
      free: isFree
        ? Math.min(12, Math.max(1, s.cards.length))
        : r.free,
      cards: {
        ...r.cards,
        [s.spreadId]: s.cards,
      },
    }));

    go('read');
    setBackTo(from);
  };

  return (
    <TraditionProvider value={T}>
      <div className="shell">
        <div className="brand">
          <img
            src="/altartitle.png"
            alt="Altar"
            className="brand-logo"
          />

          {isGuest ? (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className="muted" style={{ fontSize: '0.8rem' }}>
                Guest demo
              </span>

              <button
                type="button"
                className="btn"
                onClick={() => void exitGuest()}
              >
                Exit demo
              </button>
            </div>
          ) : (
            <UserButton />
          )}
        </div>

        <div className="trad">
          <div
            className="seg"
            role="group"
            aria-label="Interpretation tradition"
          >
            {TRADITION_IDS.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={read.tradition === id}
                onClick={() =>
                  setRead((r) => ({
                    ...r,
                    tradition: id,
                  }))
                }
              >
                {TRADITIONS[id].label}
              </button>
            ))}
          </div>

          <p className="muted small">{T.tagline}</p>
        </div>

        <main>
          {tab === 'home' && (
            <HomeTab
              readings={readings}
              onOpenReading={openSaved}
              onGoTo={go}
            />
          )}

          {tab === 'read' && backTo && (
            <button
              type="button"
              className="btn ghost sm"
              style={{ marginBottom: 12 }}
              onClick={() => go(backTo)}
            >
              ← Back to {backTo === 'journal' ? 'Saved' : 'Home'}
            </button>
          )}

          {tab === 'read' && (
            <ReadTab
              read={read}
              setRead={setRead}
              onCardInfo={showCard}
              toast={toast}
            />
          )}

          {tab === 'journal' && <JournalTab onOpen={openSaved} />}

          {tab === 'chart' && <ChartTab />}
        </main>
      </div>

      <nav className="tabs" aria-label="Sections">
        <div className="tabs-in">
          {TABS.map(([id, label, icon]) => (
            <button
              key={id}
              type="button"
              className="tab"
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => go(id)}
            >
              {Icons[icon]}
              {label}
            </button>
          ))}
        </div>
      </nav>

      <CardDetail
        card={infoId === null ? null : T.cards[infoId]}
        onClose={() => setInfoId(null)}
        onOpen={showCard}
      />

      {toastMsg && (
        <div className="toast" role="status">
          {toastMsg}
        </div>
      )}
    </TraditionProvider>
  );
}