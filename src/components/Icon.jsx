import {
  Camera,
  ClipboardCheck,
  Clapperboard,
  Disc3,
  Lightbulb,
  Rotate3d,
  Speaker,
  Theater,
} from 'lucide-react';

// Keys used by `icon` in data/assets.js.
const ASSET_ICONS = {
  booth: Rotate3d,
  dj: Disc3,
  camera: Camera,
  video: Clapperboard,
  sound: Speaker,
  light: Lightbulb,
  stage: Theater,
  plan: ClipboardCheck,
};

export function AssetIcon({ name, size = 24, ...props }) {
  const Component = ASSET_ICONS[name] ?? Camera;
  return <Component size={size} aria-hidden="true" {...props} />;
}

// lucide dropped brand logos in v1, so the two we need are inlined.
const SOCIAL_PATHS = {
  facebook:
    'M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z',
  instagram:
    'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm0 1.8a2.7 2.7 0 0 0-2.7 2.7v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9ZM12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4Zm0 1.8a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Zm4.7-3.1a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z',
};

export function SocialIcon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={SOCIAL_PATHS[name]} />
    </svg>
  );
}
