import Image from 'next/image';

// Relative luminance of a #rrggbb colour, 0 (black) to 1 (white).
function luminance(hex) {
  const n = parseInt((hex || '#ffffff').slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

/**
 * A phone showing one capture the way a real screenshot looks: a status bar
 * (time, signal, battery) above the app in the app's own top colour, the
 * whole 390x844 capture below it with nothing cropped or covered, and the
 * home indicator under it. `img.top` / `img.bottom` are the capture's edge
 * colours, sampled when the captures are imported.
 */
export function Phone({ img, alt, sizes, priority, loading, className = '', ...rest }) {
  const top = img.top || '#ffffff';
  const bottom = img.bottom || top;
  const ink = (c) => (luminance(c) > 0.4 ? '#0b0e15' : '#ffffff');

  return (
    <div className={`v2-phone ${className}`.trim()} {...rest}>
      <div className="v2-phone-screen">
        <div className="v2-phone-status" style={{ background: top, color: ink(top) }} aria-hidden="true">
          <span className="v2-phone-time">9:41</span>
          <span className="v2-phone-island" />
          <svg className="v2-phone-icons" viewBox="0 0 66 12" fill="currentColor">
            {/* Signal */}
            <rect x="0" y="8" width="3" height="4" rx="0.8" />
            <rect x="4.5" y="6" width="3" height="6" rx="0.8" />
            <rect x="9" y="3.5" width="3" height="8.5" rx="0.8" />
            <rect x="13.5" y="1" width="3" height="11" rx="0.8" />
            {/* Wi-Fi */}
            <path d="M29 2.2a10.6 10.6 0 0 1 7.5 3.1l-1.4 1.4a8.6 8.6 0 0 0-12.2 0l-1.4-1.4A10.6 10.6 0 0 1 29 2.2Zm0 3.8a6.8 6.8 0 0 1 4.8 2l-1.4 1.4a4.8 4.8 0 0 0-6.8 0l-1.4-1.4a6.8 6.8 0 0 1 4.8-2Zm0 3.8a3 3 0 0 1 2.1.9L29 12.8l-2.1-2.1a3 3 0 0 1 2.1-.9Z" />
            {/* Battery */}
            <rect x="41" y="1" width="21.5" height="10.5" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.45" />
            <rect x="43" y="3" width="15" height="6.5" rx="1.6" />
            <path d="M63.8 4.3v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fillOpacity="0.45" />
          </svg>
        </div>
        <Image src={img.src} alt={alt} width={img.w} height={img.h} sizes={sizes} priority={priority} loading={loading} />
        <div className="v2-phone-home" style={{ background: bottom, color: ink(bottom) }} aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
