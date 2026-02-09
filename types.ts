
export enum MusicProvider {
  SPOTIFY = 'Spotify',
  YOUTUBE = 'YouTube Music',
  APPLE = 'Apple Music',
  TIDAL = 'Tidal',
  DEEZER = 'Deezer',
  SOUNDCLOUD = 'SoundCloud'
}

export interface Playlist {
  id: string;
  name: string;
  provider: MusicProvider;
  trackCount: number;
  imageUrl: string;
  description?: string;
}

export interface TransferStatus {
  step: 'select-source' | 'select-playlists' | 'select-destination' | 'processing' | 'completed';
  source?: MusicProvider;
  destination?: MusicProvider;
  selectedPlaylists: string[];
}

export interface MusicStats {
  month: string;
  tracks: number;
  playlists: number;
}

export interface ProviderConnection {
  provider: MusicProvider;
  isConnected: boolean;
  username?: string;
  lastSynced?: string;
}
