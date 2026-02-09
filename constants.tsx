
import React from 'react';
import { Playlist, MusicProvider } from './types';

// Use MusicProvider enum as keys for PROVIDER_STYLES to ensure type consistency
export const PROVIDER_STYLES: Record<string, { color: string; bg: string; icon: string }> = {
  [MusicProvider.SPOTIFY]: { color: '#1DB954', bg: 'bg-green-500', icon: 'https://cdn-icons-png.flaticon.com/512/174/174872.png' },
  [MusicProvider.YOUTUBE]: { color: '#FF0000', bg: 'bg-red-600', icon: 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png' },
  [MusicProvider.APPLE]: { color: '#FA243C', bg: 'bg-pink-500', icon: 'https://cdn-icons-png.flaticon.com/512/732/732181.png' },
  [MusicProvider.TIDAL]: { color: '#000000', bg: 'bg-slate-900', icon: 'https://cdn-icons-png.flaticon.com/512/6034/6034033.png' },
  [MusicProvider.DEEZER]: { color: '#A238FF', bg: 'bg-purple-500', icon: 'https://cdn-icons-png.flaticon.com/512/2111/2111368.png' },
};

// Explicitly type MOCK_PLAYLISTS and use enum values to satisfy Playlist interface requirements
export const MOCK_PLAYLISTS: Playlist[] = [
  { id: '1', name: 'Summer Vibes 2024', provider: MusicProvider.SPOTIFY, trackCount: 42, imageUrl: 'https://picsum.photos/seed/summer/400/400', description: 'Sun, beach and chilling.' },
  { id: '2', name: 'Deep Focus', provider: MusicProvider.YOUTUBE, trackCount: 110, imageUrl: 'https://picsum.photos/seed/focus/400/400', description: 'Concentration at its peak.' },
  { id: '3', name: 'Techno Underground', provider: MusicProvider.SPOTIFY, trackCount: 85, imageUrl: 'https://picsum.photos/seed/techno/400/400', description: 'Pure beats for the night.' },
  { id: '4', name: 'Classic Rock Gold', provider: MusicProvider.APPLE, trackCount: 64, imageUrl: 'https://picsum.photos/seed/rock/400/400', description: 'The legends never die.' },
  { id: '5', name: 'Lo-Fi Chill Hop', provider: MusicProvider.TIDAL, trackCount: 156, imageUrl: 'https://picsum.photos/seed/lofi/400/400', description: 'Beats to study/relax to.' },
  { id: '6', name: 'Workout Power', provider: MusicProvider.DEEZER, trackCount: 28, imageUrl: 'https://picsum.photos/seed/gym/400/400', description: 'Pump it up.' },
];

export const MOCK_STATS = [
  { month: 'Jan', tracks: 120, playlists: 4 },
  { month: 'Feb', tracks: 190, playlists: 5 },
  { month: 'Mar', tracks: 150, playlists: 3 },
  { month: 'Apr', tracks: 210, playlists: 6 },
  { month: 'May', tracks: 250, playlists: 8 },
  { month: 'Jun', tracks: 300, playlists: 10 },
];
