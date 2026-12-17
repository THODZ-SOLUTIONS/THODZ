import { SOCIALS } from '@/lib/config';
import { ICON_PATHS, SOCIAL_ICON } from './icons';

export function Icon({ name, size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

export default function SocialIcons({ labelledBy }) {
  return (
    <ul className="social" aria-labelledby={labelledBy}>
      {SOCIALS.map(({ name, url }) => (
        <li key={name}>
          <a href={url} rel="me noreferrer" target="_blank" aria-label={name} title={name}>
            <Icon name={SOCIAL_ICON[name]} />
          </a>
        </li>
      ))}
    </ul>
  );
}
