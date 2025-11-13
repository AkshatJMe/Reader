interface TextDisplayProps {
  text: string;
  currentCharIndex: number;
  theme: 'light' | 'dark';
}

export function TextDisplay({ text, currentCharIndex, theme }: TextDisplayProps) {
  if (!text) return null;

  const beforeCurrent = text.slice(0, currentCharIndex);
  const currentWord = getCurrentWord(text, currentCharIndex);
  const afterCurrent = text.slice(currentCharIndex + currentWord.length);

  return (
    <div
      className={`p-6 rounded-xl leading-relaxed text-lg transition-all duration-300 ${
        theme === 'light'
          ? 'bg-gray-50 text-gray-800'
          : 'bg-gray-800 text-gray-200'
      }`}
    >
      <span>{beforeCurrent}</span>
      <span className="relative inline-block">
        <span className="bg-blue-500 text-white px-1 rounded animate-pulse">
          {currentWord}
        </span>
      </span>
      <span>{afterCurrent}</span>
    </div>
  );
}

function getCurrentWord(text: string, charIndex: number): string {
  if (charIndex >= text.length) return '';

  let start = charIndex;
  let end = charIndex;

  while (start > 0 && !/\s/.test(text[start - 1])) {
    start--;
  }

  while (end < text.length && !/\s/.test(text[end])) {
    end++;
  }

  return text.slice(start, end);
}
