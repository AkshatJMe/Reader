export interface AppSettings {
  theme: 'light' | 'dark';
  voiceURI: string;
}

export interface ReadingState {
  isPlaying: boolean;
  currentWordIndex: number;
  text: string;
}
