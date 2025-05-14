
import React from 'react';

interface WordsDisplayProps {
  words: string[];
  wordIndex: number;
  charIndex: number;
  input: string;
  wordSpanRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
}

const WordsDisplay: React.FC<WordsDisplayProps> = ({
  words,
  wordIndex,
  charIndex,
  input,
  wordSpanRefs
}) => {
  return (
    <div 
      className="text-xl leading-relaxed tracking-wide overflow-hidden max-h-[40vh]"
      style={{ wordBreak: 'break-word' }}
    >
      {words.map((word, wIndex) => (
        <span
          key={wIndex}
          ref={el => wordSpanRefs.current[wIndex] = el}
          className={`mr-2 ${wordIndex === wIndex ? 'relative' : wIndex < wordIndex ? 'opacity-50' : ''}`}
        >
          {word.split('').map((char, cIndex) => {
            let className = 'character';
            
            // Only style the current word's characters
            if (wIndex === wordIndex) {
              const inputChar = input[cIndex];
              if (cIndex < input.length) {
                className += inputChar === char ? ' character-correct' : ' character-incorrect';
              }
              if (cIndex === charIndex) {
                className += ' character-current';
              }
            }
            
            return <span key={cIndex} className={className}>{char}</span>;
          })}
        </span>
      ))}
    </div>
  );
};

export default WordsDisplay;
