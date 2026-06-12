import { useCallback, useState } from 'react';
import AwakenMascot3D from './AwakenMascot3D.jsx';

const lines = [
  { text: '재미도 기술이다!', lang: 'ko-KR' },
  { text: '오늘은 한 번 뛰어볼까?', lang: 'ko-KR' },
  { text: '상상력에 시동 걸자!', lang: 'ko-KR' },
  { text: '히히, 즐거운 걸 만들자!', lang: 'ko-KR' },
];

export default function HeroMascot() {
  const [lineIndex, setLineIndex] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [popping, setPopping] = useState(false);
  const [awake, setAwake] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const wake = useCallback(() => setAwake(true), []);
  const rest = useCallback(() => setAwake(false), []);
  const trackPointer = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    });
    setAwake(true);
  }, []);

  const finishSpeaking = useCallback(() => {
    window.setTimeout(() => setSpeaking(false), 900);
  }, []);

  const speak = useCallback((line) => {
    setSpeaking(true);

    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      finishSpeaking();
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(line.text);
    utterance.lang = line.lang;
    utterance.rate = 1.04;
    utterance.pitch = 1.08;
    utterance.onend = finishSpeaking;
    utterance.onerror = finishSpeaking;
    window.speechSynthesis.speak(utterance);
  }, [finishSpeaking]);

  const talk = useCallback(() => {
    setLineIndex((current) => {
      const next = (current + 1 + Math.floor(Math.random() * (lines.length - 1))) % lines.length;
      speak(lines[next]);
      return next;
    });

    setAwake(true);
    setPopping(false);
    window.requestAnimationFrame(() => setPopping(true));
    window.setTimeout(() => setPopping(false), 560);
  }, [speak]);

  return (
    <div
      className={`hero-mascot${speaking ? ' is-speaking' : ''}${popping ? ' is-popping' : ''}`}
      onMouseEnter={wake}
      onMouseMove={trackPointer}
      onMouseOver={wake}
      onMouseLeave={rest}
      onPointerEnter={wake}
      onPointerMove={trackPointer}
      onPointerLeave={rest}
      onFocus={wake}
      onBlur={rest}
      onClick={talk}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          talk();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Talk with Rocinante mascot"
    >
      <span className="hero-mascot-aura" aria-hidden="true" />
      <span className="hero-mascot-sparkle sparkle-a" aria-hidden="true" />
      <span className="hero-mascot-sparkle sparkle-b" aria-hidden="true" />
      <span className="hero-mascot-sparkle sparkle-c" aria-hidden="true" />
      <span className="hero-mascot-burst" aria-hidden="true" />
      <img src="/images/horse-face.png" alt="Rocinante mascot" className="hero-mascot-image" />
      {(awake || speaking) && (
        <AwakenMascot3D awake={awake || speaking} speaking={speaking} popping={popping} pointer={pointer} />
      )}
      <div className="hero-mascot-bubble" aria-live="polite">
        {lines[lineIndex].text}
      </div>
    </div>
  );
}
