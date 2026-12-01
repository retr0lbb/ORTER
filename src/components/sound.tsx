"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

type Sound = {
  playing: boolean;
  time: number;
  duration: number;
  volume: number;
  play: () => void;
  pause: () => void;
  stop: () => void;
  toggle: () => void;
  seek: (delta: number) => void;
  setVolume: (v: number) => void;
};

const SoundContext = createContext<Sound | null>(null);

function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used inside <SoundProvider>");
  return ctx;
}

/**
 * Owns the page's one audio track. Exposes `data-sound="on|off"` so server
 * markup can react with the `sound-on:` variant (see globals.css).
 */
export function SoundProvider({
  src,
  children,
}: {
  src: string;
  children: ReactNode;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.4);

  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);

  const play = useCallback(() => {
    audio.current?.play().catch(() => setPlaying(false));
  }, []);
  const pause = useCallback(() => audio.current?.pause(), []);

  const value = useMemo<Sound>(
    () => ({
      playing,
      time,
      duration,
      volume,
      play,
      pause,
      stop: () => {
        const a = audio.current;
        if (!a) return;
        a.pause();
        a.currentTime = 0;
      },
      toggle: () => (playing ? pause() : play()),
      seek: (delta) => {
        const a = audio.current;
        if (!a) return;
        a.currentTime = Math.min(
          Math.max(a.currentTime + delta, 0),
          a.duration || 0,
        );
      },
      setVolume: setVolumeState,
    }),
    [playing, time, duration, volume, play, pause],
  );

  return (
    <SoundContext value={value}>
      {/* biome-ignore lint/a11y/useMediaCaption: instrumental background music */}
      <audio
        ref={audio}
        src={src}
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <div data-sound={playing ? "on" : "off"} className="contents">
        {children}
      </div>
    </SoundContext>
  );
}

// 6×3 dot matrix (1 = lit while playing).
const soundDots = ["010110", "111111", "101101"];
const flicker = [
  "animate-[pulse_0.6s_ease-in-out_infinite]",
  "animate-[pulse_0.9s_ease-in-out_infinite]",
  "animate-[pulse_0.45s_ease-in-out_infinite]",
];

/** Corner "SOM [LIGADO]" toggle. */
export function SoundToggle({ className }: { className?: string }) {
  const { playing, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Desligar som" : "Ligar som"}
      className={cn("flex items-center gap-[10px]", className)}
    >
      <span className="flex flex-col gap-[2px]">
        {soundDots.map((row, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static pattern
          <span key={i} className="flex gap-[2px]">
            {[...row].map((on, j) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: static pattern
                key={j}
                className={cn(
                  "size-[2px]",
                  playing && on === "1"
                    ? cn("bg-text-hi", flicker[(i + j) % flicker.length])
                    : "bg-white/20",
                )}
              />
            ))}
          </span>
        ))}
      </span>
      <span className="font-mono text-[11px] font-bold tracking-label text-text-hi">
        SOM [{playing ? "LIGADO" : "DESLIGADO"}]
      </span>
    </button>
  );
}

const keyBase =
  "flex h-[32px] w-[44px] items-center justify-center rounded-[2px] border border-black/40 text-[#1A1D26]";
const keyUp =
  "border-b-4 bg-linear-to-b from-[#FAFBFC] to-[#C9CED7] active:border-b active:border-t-3";
const keyDown = "border-t-3 bg-linear-to-b from-[#A9AFBB] to-[#CDD2DA]";

/** Walkman piano keys: back, play, pause, forward, stop. */
export function TapeKeys() {
  const { playing, play, pause, stop, seek } = useSound();
  const keys: {
    icon: IconName;
    label: string;
    onClick: () => void;
    down?: boolean;
  }[] = [
    {
      icon: "skip-back",
      label: "Voltar 10 segundos",
      onClick: () => seek(-10),
    },
    { icon: "play", label: "Tocar", onClick: play, down: playing },
    { icon: "pause", label: "Pausar", onClick: pause },
    {
      icon: "skip-forward",
      label: "Avançar 10 segundos",
      onClick: () => seek(10),
    },
    { icon: "square", label: "Parar", onClick: stop },
  ];
  return (
    <div className="flex gap-[3px]">
      {keys.map((key) => (
        <button
          key={key.icon}
          type="button"
          aria-label={key.label}
          aria-pressed={key.icon === "play" ? playing : undefined}
          onClick={key.onClick}
          className={cn(keyBase, key.down ? keyDown : keyUp)}
        >
          <Icon name={key.icon} className="size-3.25" />
        </button>
      ))}
    </div>
  );
}

const mmss = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function TapeCounter({ className }: { className?: string }) {
  const { time, duration } = useSound();
  return (
    <span className={className}>
      {mmss(time)} / {mmss(duration)}
    </span>
  );
}

/** VOL slider styled as the walkman's track and knob. */
export function TapeVolume() {
  const { volume, setVolume } = useSound();
  return (
    <input
      type="range"
      min={0}
      max={1}
      step={0.01}
      value={volume}
      onChange={(e) => setVolume(Number(e.target.value))}
      aria-label="Volume"
      className="h-[14px] w-[110px] cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:h-[14px] [&::-moz-range-thumb]:w-[10px] [&::-moz-range-thumb]:rounded-[1px] [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-black/50 [&::-moz-range-thumb]:bg-linear-to-b [&::-moz-range-thumb]:from-white [&::-moz-range-thumb]:to-[#B9BEC8] [&::-moz-range-track]:h-[6px] [&::-moz-range-track]:rounded-[1px] [&::-moz-range-track]:border-b [&::-moz-range-track]:border-white/40 [&::-moz-range-track]:bg-[#1A1D26] [&::-webkit-slider-runnable-track]:h-[6px] [&::-webkit-slider-runnable-track]:rounded-[1px] [&::-webkit-slider-runnable-track]:border-b [&::-webkit-slider-runnable-track]:border-white/40 [&::-webkit-slider-runnable-track]:bg-[#1A1D26] [&::-webkit-slider-thumb]:-mt-[4px] [&::-webkit-slider-thumb]:h-[14px] [&::-webkit-slider-thumb]:w-[10px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[1px] [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-black/50 [&::-webkit-slider-thumb]:bg-linear-to-b [&::-webkit-slider-thumb]:from-white [&::-webkit-slider-thumb]:to-[#B9BEC8]"
    />
  );
}
