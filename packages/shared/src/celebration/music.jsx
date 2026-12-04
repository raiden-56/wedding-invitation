import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';

/**
 * Background music that only starts after a user gesture (call `start()` from a click).
 * - With `src` (e.g. '/music/song.mp3' in public/), plays that file on loop.
 * - Without `src`, plays a gentle synthesised music-box melody (public-domain tunes) — no file needed.
 */

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
const M = { C4: 60, D4: 62, E4: 64, F4: 65, G4: 67, A4: 69, B4: 71, C5: 72, D5: 74, E5: 76, F5: 77, G5: 79, A3: 57, C3: 48, F3: 53, G3: 55 };

/** Melodies: [note, beats]. Happy Birthday (public domain) and a lullaby (Brahms, public domain). */
export const MELODIES = {
  birthday: {
    bpm: 96,
    notes: [
      ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
      ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
      ['G4', 0.75], ['G4', 0.25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
      ['F5', 0.75], ['F5', 0.25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 3],
    ],
    bass: [['C3', 3], ['G3', 3], ['G3', 3], ['C3', 3], ['C3', 3], ['F3', 3], ['C3', 2], ['G3', 1], ['C3', 3]],
  },
  twinkle: {
    bpm: 104,
    notes: [
      ['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2],
      ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2],
      ['G4', 1], ['G4', 1], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 2],
      ['G4', 1], ['G4', 1], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 2],
      ['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2],
      ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2],
    ],
    bass: [['C3', 4], ['C3', 4], ['F3', 4], ['C3', 4], ['C3', 4], ['G3', 4], ['C3', 4], ['G3', 4], ['C3', 4], ['C3', 4], ['F3', 4], ['C3', 4]],
  },
  lullaby: {
    bpm: 84,
    notes: [
      ['E4', 0.5], ['E4', 0.5], ['G4', 2], ['E4', 0.5], ['E4', 0.5], ['G4', 2],
      ['E4', 0.5], ['G4', 0.5], ['C5', 1], ['B4', 1.5], ['A4', 0.5], ['A4', 1], ['G4', 1],
      ['D4', 0.5], ['E4', 0.5], ['F4', 1], ['D4', 1], ['D4', 0.5], ['E4', 0.5], ['F4', 2],
      ['D4', 0.5], ['F4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 1], ['B4', 1], ['C5', 3],
    ],
    bass: [['C3', 3], ['C3', 3], ['C3', 3], ['F3', 3], ['G3', 3], ['G3', 3], ['G3', 3], ['C3', 3]],
  },
};

function createSynth(melodyKey) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0.22;
  const reverb = ctx.createDelay();
  reverb.delayTime.value = 0.22;
  const fb = ctx.createGain();
  fb.gain.value = 0.28;
  reverb.connect(fb).connect(reverb);
  reverb.connect(master);
  master.connect(ctx.destination);
  const tune = MELODIES[melodyKey] || MELODIES.birthday;
  const beat = 60 / tune.bpm;
  let timer;

  const bell = (freq, at, dur, gain) => {
    [1, 2.01, 3].forEach((mult, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = i ? 'sine' : 'triangle';
      o.frequency.value = freq * mult;
      const peak = gain / (i ? 3 + i * 2 : 1);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(peak, at + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g);
      g.connect(master);
      g.connect(reverb);
      o.start(at);
      o.stop(at + dur + 0.05);
    });
  };

  const schedule = () => {
    let t = ctx.currentTime + 0.1;
    let tb = t;
    tune.notes.forEach(([n, b]) => {
      bell(NOTE(M[n]), t, Math.max(1.2, b * beat * 1.6), 0.5);
      t += b * beat;
    });
    tune.bass.forEach(([n, b]) => {
      bell(NOTE(M[n]), tb, b * beat * 1.2, 0.18);
      tb += b * beat;
    });
    const length = (t - ctx.currentTime + beat * 2) * 1000;
    timer = setTimeout(schedule, length);
  };

  return {
    play() {
      ctx.resume();
      if (!timer) schedule();
    },
    pause() {
      ctx.suspend();
    },
    setMuted(m) {
      master.gain.setTargetAtTime(m ? 0 : 0.22, ctx.currentTime, 0.05);
    },
    destroy() {
      clearTimeout(timer);
      ctx.close();
    },
  };
}

export function useBackgroundMusic({ src, melody = 'birthday', volume = 0.6 } = {}) {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const ensure = useCallback(() => {
    if (player.current) return player.current;
    if (src) {
      const audio = new Audio(src);
      audio.loop = true;
      audio.volume = volume;
      player.current = {
        play: () => audio.play().catch(() => {}),
        pause: () => audio.pause(),
        setMuted: (m) => (audio.muted = m),
        destroy: () => audio.pause(),
      };
    } else {
      player.current = createSynth(melody);
    }
    return player.current;
  }, [src, melody, volume]);

  const start = useCallback(() => {
    ensure().play();
    setPlaying(true);
  }, [ensure]);

  const toggle = useCallback(() => {
    const p = ensure();
    setPlaying((on) => {
      on ? p.pause() : p.play();
      return !on;
    });
  }, [ensure]);

  const toggleMute = useCallback(() => {
    const p = ensure();
    setMuted((m) => {
      p.setMuted(!m);
      return !m;
    });
  }, [ensure]);

  useEffect(() => () => player.current?.destroy(), []);
  return { playing, muted, start, toggle, toggleMute };
}

/** Floating play/pause + mute control. Style through `className` (container) and `buttonClass`. */
export function MusicControl({ music, className = '', buttonClass = '' }) {
  const btn = `grid h-11 w-11 place-items-center rounded-full backdrop-blur transition ${buttonClass}`;
  return (
    <div className={`fixed bottom-5 right-5 z-[60] flex items-center gap-2 ${className}`}>
      <button onClick={music.toggle} aria-label={music.playing ? 'Pause music' : 'Play music'} className={btn}>
        {music.playing ? <Pause size={17} /> : <Play size={17} className="translate-x-px" />}
      </button>
      <button onClick={music.toggleMute} aria-label={music.muted ? 'Unmute music' : 'Mute music'} className={btn}>
        {music.muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
      </button>
      {music.playing && !music.muted && (
        <span className="flex h-11 items-end gap-0.5 pb-3" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="w-1 animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-current" style={{ animationDelay: `${i * 0.15}s`, height: 8 }} />
          ))}
          <style>{'@keyframes eq{0%,100%{height:6px}50%{height:18px}}'}</style>
        </span>
      )}
      <Music size={0} className="hidden" />
    </div>
  );
}
