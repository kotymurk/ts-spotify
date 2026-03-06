import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react';

export function SearchBar() {
  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    console.log('🔍 Searching for:', query);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('📤 Form submitted');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      console.log('⚡ Quick search');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: '16px 20px',
        backgroundColor: '#181818',
        borderBottom: '1px solid #282828',
      }}
    >
      <input
        type='text'
        onChange={handleSearch}
        onKeyDown={handleKeyDown}
        placeholder='🔍 Search tracks, artists...'
        style={{
          maxWidth: '400px',
          padding: '12px 16px',
          borderRadius: '20px',
          border: 'none',
          backgroundColor: '#282828',
          color: 'white',
          fontSize: '14px',
          outline: 'none',
        }}
      />
    </form>
  );
}
