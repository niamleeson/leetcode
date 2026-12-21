import { useEffect, useState } from 'react';
import type { RunFrame } from '../../data/walkthroughs/dailyRuns';

type Part = 'question' | 'answer';
type Reading = { part: Part } | null;

function hasSpeech() {
  return typeof window !== 'undefined' && !!window.speechSynthesis && !!window.SpeechSynthesisUtterance;
}

// Keep symbols useful on the diagram without asking the voice to read code.
export function spokenText(text: string) {
  return text
    .replace(/\+(?=\d)/g, 'plus ')
    .replace(/[−-](?=\d)/g, 'minus ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/→/g, ' to ')
    .replace(/\b(GCD|LCM|DP|ID)(?=s?\b)/g, (word) => word.split('').join(' '))
    .replace(/“([a-z0-9]+)”/gi, (_, letters: string) => letters.toUpperCase().split('').join(' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function speak(text: string, rate: number, done: () => void, failed: () => void) {
  const synth = window.speechSynthesis;
  let current: SpeechSynthesisUtterance | undefined;
  let timeout: number;
  // Some engines never report an error when there is no installed voice.
  const stop = () => {
    window.clearTimeout(timeout);
    if (!current) return;
    current.onend = current.onerror = null;
    current = undefined;
    synth.cancel();
  };
  try {
    current = new SpeechSynthesisUtterance(spokenText(text));
    current.lang = 'en-US';
    current.rate = rate;
    const voices = synth.getVoices().filter((voice) => voice.localService && /^en([-_]|$)/i.test(voice.lang));
    const voice = voices.find((v) => v.default) ?? voices.find((v) => v.lang === 'en-US') ?? voices[0];
    if (voice) current.voice = voice;
    current.onend = () => {
      if (!current) return;
      window.clearTimeout(timeout);
      current = undefined;
      done();
    };
    current.onerror = () => {
      if (!current) return;
      window.clearTimeout(timeout);
      current = undefined;
      failed();
    };
    timeout = window.setTimeout(
      () => {
        stop();
        failed();
      },
      8000 + (text.length * 160) / rate,
    );
    synth.speak(current);
  } catch {
    stop();
    failed();
  }
  return stop;
}

export default function useDailyPlayback<T extends RunFrame>(frames: T[]) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [listening, setListening] = useState(false);
  const [reading, setReading] = useState<Reading>(null);
  const [voiceError, setVoiceError] = useState(false);
  const frame = frames[index];
  const last = frames.length - 1;

  function seek(target: number) {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(last, target)));
    setReading(listening ? { part: 'question' } : null);
  }
  function play() {
    if (playing) {
      setPlaying(false);
      setReading(null);
      return;
    }
    if (index === last) setIndex(0);
    setPlaying(true);
    if (listening && (!reading || index === last)) setReading({ part: 'question' });
  }
  function toggleVoice() {
    setVoiceError(false);
    setListening(!listening);
    setReading(listening ? null : { part: 'question' });
  }

  // A manual step reads just that step. Play waits for the whole exchange,
  // even if it was pressed while the current question was already playing.
  useEffect(() => {
    if (!frame || !reading) return;
    let delay: number;
    const question = reading.part === 'question';
    const finish = () => {
      if (question) {
        delay = window.setTimeout(() => setReading({ part: 'answer' }), 750 / speed);
      } else {
        setReading(null);
        if (index === last) setPlaying(false);
      }
    };
    const fail = () => {
      setVoiceError(true);
      setReading(null);
      setListening(false);
    };
    const cancel = speak(question ? frame.title : frame.caption, speed, finish, fail);
    return () => {
      window.clearTimeout(delay);
      cancel();
    };
  }, [frame, reading, speed, index, last]);

  useEffect(() => {
    if (!frame || !playing || reading) return;
    if (index === last) {
      setPlaying(false);
      return;
    }
    const words = (frame.title + ' ' + frame.caption).split(/\s+/).length;
    const timer = window.setTimeout(
      () => {
        setIndex(index + 1);
        if (listening) setReading({ part: 'question' });
        else if (index + 1 === last) setPlaying(false);
      },
      (listening ? 550 : Math.max(3400, words * 260)) / speed,
    );
    return () => window.clearTimeout(timer);
  }, [index, last, playing, reading, speed, frame, listening]);

  useEffect(() => {
    const pause = () => {
      if (document.hidden) {
        setReading(null);
        setPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', pause);
    return () => document.removeEventListener('visibilitychange', pause);
  }, []);

  return {
    index,
    last,
    frame,
    speed,
    setSpeed,
    seek,
    play,
    playing,
    canListen: hasSpeech(),
    listening,
    toggleVoice,
    speaking: reading?.part,
    voiceError,
  };
}
