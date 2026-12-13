import { useState, type CSSProperties } from 'react';

interface ServiceFallbackPageProps {
  mode?: 'render' | 'network';
  onRetry?: () => void;
}

const STUDIO_EMAIL = 'hello@interiorscoop.com';

const styles: Record<string, CSSProperties> = {
  shell: {
    minHeight: '100svh',
    width: '100%',
    backgroundColor: '#F6F4F0',
    color: '#1C1B19',
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '28px 24px',
    boxSizing: 'border-box',
  },
  container: {
    width: '100%',
    maxWidth: '920px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    paddingBottom: '16px',
    borderBottom: '1px solid rgba(28, 27, 25, 0.12)',
  },
  brand: {
    fontFamily: "Georgia, 'Times New Roman', serif",
    fontSize: '26px',
    letterSpacing: '-0.02em',
    color: '#1C1B19',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
  },
  monoTag: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    fontSize: '11px',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    color: '#8E5438',
  },
  main: {
    padding: '48px 0',
  },
  heading: {
    fontFamily: "Georgia, 'Times New Roman', serif",
    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
    lineHeight: 1.04,
    letterSpacing: '-0.02em',
    margin: '16px 0 18px',
    fontWeight: 400,
    color: '#1C1B19',
  },
  copy: {
    fontSize: '16px',
    lineHeight: 1.65,
    color: 'rgba(28, 27, 25, 0.8)',
    maxWidth: '580px',
    margin: '0 0 28px',
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '36px',
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '13px 24px',
    borderRadius: '9999px',
    backgroundColor: '#2B231D',
    color: '#FAF7F2',
    border: 'none',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '13px 22px',
    borderRadius: '9999px',
    backgroundColor: '#EFEAE2',
    color: '#1C1B19',
    border: '1px solid rgba(28, 27, 25, 0.14)',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
  },
  card: {
    backgroundColor: '#EFEAE2',
    border: '1px solid rgba(28, 27, 25, 0.12)',
    borderRadius: '24px',
    overflow: 'hidden',
    maxWidth: '560px',
  },
  cardHeader: {
    padding: '14px 22px',
    borderBottom: '1px solid rgba(28, 27, 25, 0.12)',
    backgroundColor: 'rgba(250, 247, 242, 0.7)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row: {
    padding: '16px 22px',
    borderBottom: '1px solid rgba(28, 27, 25, 0.1)',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
  },
  rowLast: {
    padding: '16px 22px',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
  },
  rowLabel: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    fontSize: '11px',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    color: 'rgba(28, 27, 25, 0.72)',
  },
  rowValue: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#1C1B19',
    textDecoration: 'none',
  },
  footer: {
    paddingTop: '18px',
    borderTop: '1px solid rgba(28, 27, 25, 0.12)',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: '10px',
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    fontSize: '11px',
    color: 'rgba(28, 27, 25, 0.72)',
  },
};

export function ServiceFallbackPage({
  mode = 'render',
  onRetry,
}: ServiceFallbackPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
      } else {
        const area = document.createElement('textarea');
        area.value = STUDIO_EMAIL;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopied(true);
      globalThis.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${STUDIO_EMAIL}`;
    }
  };

  const handleReload = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div style={styles.shell} role="alert" aria-live="assertive">
      <header style={{ ...styles.container, ...styles.header }}>
        <a href="https://interiorscoop.com" style={styles.brand}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 64 64"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          >
            <path
              d="M12 53V28a20 20 0 0 1 40 0v25H40V29a8 8 0 0 0-16 0v24H12z"
              fill="#9A5B3C"
            />
            <circle cx="32" cy="30" r="5.5" fill="#E3AF73" />
            <rect x="8" y="49" width="48" height="6" rx="3" fill="#B5754D" />
          </svg>
          <span>
            Interior<span style={{ color: '#8E5438' }}>Scoop</span>
          </span>
        </a>

        <span style={styles.monoTag}>
          {mode === 'network' ? 'Server Unavailable' : 'Display Fallback'}
        </span>
      </header>

      <main style={{ ...styles.container, ...styles.main }}>
        <p style={styles.monoTag}>Studio Showcase Notice</p>
        <h1 style={styles.heading}>
          Our showcase is taking a brief pause — our studio team is right here.
        </h1>
        <p style={styles.copy}>
          {mode === 'network'
            ? 'We are having trouble reaching the Interior Scoop server at the moment. You can try reloading the page or reach our design team directly below.'
            : 'The interactive view could not be displayed cleanly on this load. Reload to try again, or contact our studio directly by email.'}
        </p>

        <div style={styles.actions}>
          <button type="button" onClick={handleReload} style={styles.primaryBtn}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>Reload Page</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            style={styles.secondaryBtn}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
            <span>
              {copied ? 'Copied hello@interiorscoop.com' : `Copy ${STUDIO_EMAIL}`}
            </span>
          </button>
        </div>

        <section aria-label="Direct studio contact" style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.rowLabel}>Direct Studio Contact</span>
            <span style={styles.monoTag}>24h Response</span>
          </div>

          <div style={styles.row}>
            <span style={styles.rowLabel}>Email</span>
            <a href={`mailto:${STUDIO_EMAIL}`} style={styles.rowValue}>
              {STUDIO_EMAIL}
            </a>
          </div>

          <div style={styles.row}>
            <span style={styles.rowLabel}>Website</span>
            <a href="https://interiorscoop.com" style={styles.rowValue}>
              https://interiorscoop.com
            </a>
          </div>

          <div style={styles.rowLast}>
            <span style={styles.rowLabel}>Hours</span>
            <span style={styles.rowValue}>Mon – Sat, 10:00 AM – 7:00 PM</span>
          </div>
        </section>
      </main>

      <footer style={{ ...styles.container, ...styles.footer }}>
        <span>
          Thoughtfully designed interiors for homes and workspaces — crafted with
          care, delivered with trust.
        </span>
        <span>© 2026 Interior Scoop</span>
      </footer>
    </div>
  );
}
