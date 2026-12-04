'use client';

import { useEffect, useState } from 'react';

/**
 * The studio's local time, ticking. A small human signal: there are people
 * at a desk in Algiers right now. Rendered empty on the server so the
 * hydrated value is never a mismatch, then filled on mount.
 */
export function LiveClock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Algiers',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const update = () => setNow(fmt.format(new Date()));
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="v2-clock" aria-hidden="true" dir="ltr">
      <span className="v2-live-dot" />
      <span>ALG</span>
      <span className="v2-clock-time">{now || '--:--'}</span>
      <span className="v2-clock-zone">UTC+1</span>
    </span>
  );
}
