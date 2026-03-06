import type { MouseEvent } from 'react';

interface Props {
  onSeek?: (time: number) => void;
}

export function PlayerControls({ onSeek }: Props) {
  const handleProgressClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    onSeek?.(percent * 100);
    console.log('🎚 Seek to:', percent * 100, '%');
  };

  return (
    <footer
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '90px',
        backgroundColor: '#181818',
        borderTop: '1px solid #282828',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className='progress-bar'
        onClick={handleProgressClick}
        style={{
          width: '100%',
          maxWidth: '600px',
          height: '4px',
          backgroundColor: '#404040',
          borderRadius: '2px',
          cursor: 'pointer',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: '30%',
            height: '100%',
            backgroundColor: '#1db954',
            borderRadius: '2px',
          }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          marginLeft: '20px',
          color: 'white',
        }}
      >
        <button
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '20px',
          }}
        >
          ⏮
        </button>
        <button
          style={{
            background: '#1db954',
            border: 'none',
            borderRadius: '50%',
            color: 'black',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          ▶
        </button>
        <button
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '20px',
          }}
        >
          ⏭
        </button>
      </div>
    </footer>
  );
}
