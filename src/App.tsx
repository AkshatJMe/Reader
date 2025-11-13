import { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { ThemeToggle } from './components/ThemeToggle';
import { VoiceSelector } from './components/VoiceSelector';
import { TextDisplay } from './components/TextDisplay';
import { Controls } from './components/Controls';
import type { AppSettings } from './types';

function App() {
  const [settings, setSettings] = useLocalStorage<AppSettings>('reader-settings', {
    theme: 'light',
    voiceURI: '',
  });

  const [text, setText] = useLocalStorage<string>('reader-text', '');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const { voices, isPlaying, speak, pause } = useSpeechSynthesis();

  useEffect(() => {
    if (voices.length > 0 && !settings.voiceURI) {
      setSettings({ ...settings, voiceURI: voices[0].voiceURI });
    }
  }, [voices]);

  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  const handlePlay = () => {
    if (text.trim()) {
      setCurrentCharIndex(0);
      speak(text, settings.voiceURI, (charIndex) => {
        setCurrentCharIndex(charIndex);
      });
    }
  };

  const handlePause = () => {
    pause();
    setCurrentCharIndex(0);
  };

  const toggleTheme = () => {
    setSettings({
      ...settings,
      theme: settings.theme === 'light' ? 'dark' : 'light',
    });
  };

  const handleVoiceChange = (voiceURI: string) => {
    setSettings({ ...settings, voiceURI });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        settings.theme === 'light' ? 'bg-gray-100' : 'bg-gray-900'
      }`}
    >
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <BookOpen
              className={`w-8 h-8 ${
                settings.theme === 'light' ? 'text-blue-600' : 'text-blue-400'
              }`}
            />
            <h1
              className={`text-3xl font-light ${
                settings.theme === 'light' ? 'text-gray-800' : 'text-gray-100'
              }`}
            >
              Reader
            </h1>
          </div>
          <ThemeToggle theme={settings.theme} onToggle={toggleTheme} />
        </div>

        <div className="space-y-6">
          <div>
            <label
              className={`block text-sm font-medium mb-2 ${
                settings.theme === 'light' ? 'text-gray-700' : 'text-gray-300'
              }`}
            >
              Your Text
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter the text you want to read aloud..."
              rows={8}
              className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 resize-none ${
                settings.theme === 'light'
                  ? 'bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:border-blue-500'
                  : 'bg-gray-800 border-gray-600 text-gray-200 placeholder-gray-500 focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>

          {voices.length > 0 && (
            <VoiceSelector
              voices={voices}
              selectedVoice={settings.voiceURI}
              onVoiceChange={handleVoiceChange}
              theme={settings.theme}
            />
          )}

          <Controls
            isPlaying={isPlaying}
            onPlay={handlePlay}
            onPause={handlePause}
            disabled={!text.trim()}
          />

          {isPlaying && text && (
            <div className="mt-8 animate-fadeIn">
              <TextDisplay
                text={text}
                currentCharIndex={currentCharIndex}
                theme={settings.theme}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
