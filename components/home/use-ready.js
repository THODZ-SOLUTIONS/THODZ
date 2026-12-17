'use client';

import { useEffect, useState } from 'react';

// False on the server and during hydration, true once the page is running in
// a browser. Components use it to add the attributes that only make sense
// with script (aria-expanded, inert, aria-hidden): without script every tab,
// answer and person stays in the document and fully readable.
export function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

