import type { ITrack } from './music.types';

// Типы функций
export type TPlayFunction = (track: string) => void;
export type TVolumeFunction = (level: number) => void;

// 🔽 Добавил export ко всем функциям
export const play: TPlayFunction = (track) => {
  console.log(`Playing track: ${track}`);
};

export const setVolume: TVolumeFunction = function (level) {
  if (level < 0 || level > 100) {
    throw new Error('Volume level must be between 0 and 100.');
  }
  console.log(`Setting volume to: ${level}`);
};

export function addToQueue(track: ITrack, position: number = 1): void {
  console.log(
    `Adding track: ${track.title} to position: ${position} in the queue.`,
  );
}
