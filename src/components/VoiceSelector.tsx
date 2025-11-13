import { Volume2 } from 'lucide-react';

interface VoiceSelectorProps {
  voices: SpeechSynthesisVoice[];
  selectedVoice: string;
  onVoiceChange: (voiceURI: string) => void;
  theme: 'light' | 'dark';
}

export function VoiceSelector({ voices, selectedVoice, onVoiceChange, theme }: VoiceSelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <Volume2 className={`w-5 h-5 ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`} />
      <select
        value={selectedVoice}
        onChange={(e) => onVoiceChange(e.target.value)}
        className={`px-4 py-2 rounded-lg border transition-all duration-300 ${
          theme === 'light'
            ? 'bg-white border-gray-300 text-gray-800 hover:border-gray-400'
            : 'bg-gray-800 border-gray-600 text-gray-200 hover:border-gray-500'
        } focus:outline-none focus:ring-2 focus:ring-blue-500`}
      >
        {voices.map((voice) => (
          <option key={voice.voiceURI} value={voice.voiceURI}>
            {voice.name} ({voice.lang})
          </option>
        ))}
      </select>
    </div>
  );
}
