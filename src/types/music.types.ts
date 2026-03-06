export type TId = string;
export type TImageUrl = string;
export type TStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

// Базовый интерфейс для всех сущностей
export interface IBase {
  id: TId;
  createdAt: string;
  updatedAt: string;
}

// Артист
export interface IArtist extends IBase {
  name: string;
  image: TImageUrl;
  isVerified: boolean;
}

// Трек
export interface ITrack extends IBase {
  artist: IArtist;
  title: string;
  duration: number; // в секундах
  isPublished: boolean;
  audioUrl: string;
}
