import { SearchBar } from './SearchBar';
import { Track } from './Track';
import { PlayerControls } from './PlayerControls';
import { SpotifyWrapper } from './SpotifyWrapper';
import type { ITrack, IArtist } from './types/music.types';

const mockArtist: IArtist = {
  id: '1',
  name: 'Test Artist',
  image: 'https://via.placeholder.com/100',
  isVerified: true,
  createdAt: '2025-01-01',
  updatedAt: '2025-01-01',
};

const mockTrack: ITrack = {
  id: '1',
  title: 'Test Song',
  artist: mockArtist,
  duration: 180,
  isPublished: true,
  audioUrl: '',
  createdAt: '2025-01-01',
  updatedAt: '2025-01-01',
};

function App() {
  const handleSeek = (time: number) => {
    console.log('🎧 Seeking to:', time, '%');
  };

  return (
    <SpotifyWrapper>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          backgroundColor: '#121212',
          color: 'white',
        }}
      >
        <SearchBar />

        <main
          style={{
            flex: 1,
            padding: '20px',
            overflow: 'auto',
            paddingBottom: '100px',
          }}
        >
          <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>
            🎵 Spotify Clone
          </h1>

          <section style={{ marginBottom: '30px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>
              Популярные треки
            </h2>
            <Track track={mockTrack} />
          </section>
        </main>

        <PlayerControls onSeek={handleSeek} />
      </div>
    </SpotifyWrapper>
  );
}

export default App;
