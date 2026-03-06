// src/SpotifyWrapper.tsx
import type { ReactNode } from 'react';

export function SpotifyWrapper({ children }: { children: ReactNode }) {
  // const _audioRef = useRef<HTMLAudioElement>(null); // ← Закомментируйте эту строку

  return <div>{children}</div>;
}
