export interface AppScreenshot {
  id: string
  src: string
  label: string
  title: string
  caption: string
  category: 'Browse' | 'Streams & Add-ons' | 'Playback' | 'Setup'
}

export const APP_SCREENSHOTS: AppScreenshot[] = [
  {
    id: 'home',
    src: '/images/screen-home.jpg',
    label: 'Home',
    title: 'Home & Featured Discovery',
    caption: 'Featured billboard, Continue Watching & Discover rows with Xbox controller prompts.',
    category: 'Browse',
  },
  {
    id: 'discover',
    src: '/images/screen-discover.jpg',
    label: 'Discover',
    title: 'Catalogue & Search',
    caption: 'Search movies and series across clean, controller-navigable poster grids.',
    category: 'Browse',
  },
  {
    id: 'details',
    src: '/images/screen-details.jpg',
    label: 'Details',
    title: 'Title Details & Stream Picker',
    caption: 'Inspect synopsis, metadata, and pick from available provider streams with D-pad navigation.',
    category: 'Streams & Add-ons',
  },
  {
    id: 'addons',
    src: '/images/screen-addons.jpg',
    label: 'Add-ons',
    title: 'Provider & Add-on Manager',
    caption: 'Sync configured add-ons or import provider manifests directly from the app.',
    category: 'Streams & Add-ons',
  },
  {
    id: 'player',
    src: '/images/screen-player.jpg',
    label: 'Player',
    title: 'Big-Screen Video Player',
    caption: 'Clean playback HUD with seek bar, audio/subtitle controls, and quick return to sources.',
    category: 'Playback',
  },
  {
    id: 'player-opening',
    src: '/images/screen-player-opening.jpg',
    label: 'Opening',
    title: 'Controller Playback Overlay',
    caption: 'Fast stream handoff with Xbox controller hints for audio, subtitles, and speed.',
    category: 'Playback',
  },
  {
    id: 'library',
    src: '/images/screen-library.png',
    label: 'Library',
    title: 'Local Library',
    caption: 'Save favourite movies and series locally on your Windows PC or Xbox.',
    category: 'Browse',
  },
  {
    id: 'login',
    src: '/images/screen-login.png',
    label: 'Sign in',
    title: 'Account & Add-on Sync',
    caption: 'Sign in with Stremio to sync your add-ons; session keys stored in Windows Credential Locker.',
    category: 'Setup',
  },
  {
    id: 'streaming-service',
    src: '/images/screen-streaming-service.png',
    label: 'Server',
    title: 'Streaming Server Settings',
    caption: 'Configure caching, torrent profile, and custom playback server URLs.',
    category: 'Setup',
  },
]
