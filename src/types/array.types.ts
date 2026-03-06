import type { ITrack } from './music.types';



export const recentlyPlayed: readonly ITrack[] = [];

export const topTracks: readonly ITrack[] = [];

export function formatDuration(duration: number): string {
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
