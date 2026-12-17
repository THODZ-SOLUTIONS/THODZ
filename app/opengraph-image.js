import { ImageResponse } from 'next/og';

export const alt = 'THODZ SOLUTIONS, custom software development company';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The share card, in design 5's look: the dark-theme paper and ink tokens from
// styles/tokens.css converted to hex (satori has no oklch), the wordmark
// embedded as a data URI, no grid and no gradient. System fonts only: no
// network fetch during the build, and satori cannot read woff2.
const PAPER = '#04090c'; // --color-paper
const INK = '#ebeff2'; // --color-ink
const MUTED = '#89949a'; // --color-muted
const RULE = '#20282c'; // --color-rule
const ACCENT = '#bcf053'; // --color-accent

const WORDMARK = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxOTMgNjQiPjxyZWN0IHg9IjE2IiB5PSIxOCIgd2lkdGg9IjMyIiBoZWlnaHQ9IjciIHJ4PSIzLjUiIGZpbGw9IiNmM2Y2ZjgiLz48cmVjdCB4PSIxNiIgeT0iMjguNSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjciIHJ4PSIzLjUiIGZpbGw9IiM1YzdmZmYiLz48cmVjdCB4PSIxNiIgeT0iMzkiIHdpZHRoPSIxNiIgaGVpZ2h0PSI3IiByeD0iMy41IiBmaWxsPSIjN2M4ODkyIi8+PHBhdGggZmlsbD0iI2YzZjZmOCIgZD0iTTk4LjUgMjAuMTlWMjQuMDNIOTIuMTdWNDMuOTJIODcuNDFWMjQuMDNIODEuMDlWMjAuMTlaIE0xMjEuMDUgMjAuMTlWNDMuOTJIMTE2LjI5VjMzLjgySDEwNi4xMlY0My45MkgxMDEuMzZWMjAuMTlIMTA2LjEyVjI5Ljk1SDExNi4yOVYyMC4xOVogTTEyMy45OSAzMS45OVExMjMuOTkgMjguNTIgMTI1LjYyIDI1Ljc1UTEyNy4yNSAyMi45OCAxMzAuMDQgMjEuNDFRMTMyLjgzIDE5Ljg1IDEzNi4xNiAxOS44NVExMzkuNTIgMTkuODUgMTQyLjMgMjEuNDFRMTQ1LjA3IDIyLjk4IDE0Ni42OCAyNS43NVExNDguMyAyOC41MiAxNDguMyAzMS45OVExNDguMyAzNS40OSAxNDYuNjggMzguMjZRMTQ1LjA3IDQxLjAzIDE0Mi4yOCA0Mi41OVExMzkuNDkgNDQuMTYgMTM2LjE2IDQ0LjE2UTEzMi44MyA0NC4xNiAxMzAuMDQgNDIuNTlRMTI3LjI1IDQxLjAzIDEyNS42MiAzOC4yNlExMjMuOTkgMzUuNDkgMTIzLjk5IDMxLjk5Wk0xNDMuNCAzMS45OVExNDMuNCAyOS42MSAxNDIuNDggMjcuODJRMTQxLjU2IDI2LjA0IDEzOS45MyAyNS4wOFExMzguMyAyNC4xMyAxMzYuMTYgMjQuMTNRMTM0LjAyIDI0LjEzIDEzMi4zNyAyNS4wOFExMzAuNzIgMjYuMDQgMTI5LjggMjcuODJRMTI4Ljg4IDI5LjYxIDEyOC44OCAzMS45OVExMjguODggMzQuMzcgMTI5LjggMzYuMTdRMTMwLjcyIDM3Ljk3IDEzMi4zNyAzOC45NFExMzQuMDIgMzkuOTEgMTM2LjE2IDM5LjkxUTEzOC4zIDM5LjkxIDEzOS45MyAzOC45NFExNDEuNTYgMzcuOTcgMTQyLjQ4IDM2LjE3UTE0My40IDM0LjM3IDE0My40IDMxLjk5WiBNMTcyLjA0IDMyLjA5UTE3Mi4wNCAzNS42NiAxNzAuNDkgMzguMzNRMTY4Ljk1IDQxIDE2Ni4xMSA0Mi40NlExNjMuMjcgNDMuOTIgMTU5LjUzIDQzLjkySDE1MS4yM1YyMC4xOUgxNTkuNTNRMTYzLjI3IDIwLjE5IDE2Ni4xMSAyMS42NVExNjguOTUgMjMuMTEgMTcwLjQ5IDI1LjgyUTE3Mi4wNCAyOC41MiAxNzIuMDQgMzIuMDlaTTE2Ny4xOCAzMi4wOVExNjcuMTggMjguMzggMTY1LjE0IDI2LjI5UTE2My4xIDI0LjIgMTU5LjM2IDI0LjJIMTU1Ljk5VjM5Ljg3SDE1OS4zNlExNjMuMSAzOS44NyAxNjUuMTQgMzcuODNRMTY3LjE4IDM1Ljc5IDE2Ny4xOCAzMi4wOVogTTE3OS44NyAzOS45MUgxOTAuNTVWNDMuOTJIMTc0LjM2VjQwLjI1TDE4NC45NyAyNC4ySDE3NC4zNlYyMC4xOUgxOTAuNTVWMjMuODZaIi8+PC9zdmc+Cg==';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: PAPER,
          padding: 80,
          fontFamily: 'sans-serif',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={WORDMARK} width={290} height={96} alt="" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ width: 64, height: 6, background: ACCENT }} />
          <div style={{ fontSize: 84, color: INK, lineHeight: 1.05, letterSpacing: -2, maxWidth: 900 }}>
            Custom software your business runs on
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `1px solid ${RULE}`,
            paddingTop: 28,
          }}
        >
          <div style={{ fontSize: 28, color: MUTED }}>thodz.com</div>
        </div>
      </div>
    ),
    size,
  );
}
