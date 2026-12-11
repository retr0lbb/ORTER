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
import { Icon } from "@/components/ui/icon";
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

  // The metadata can load before hydration attaches the listener below,
  // so pick up a duration that is already known.
  useEffect(() => {
    const d = audio.current?.duration;
    if (d && Number.isFinite(d)) setDuration(d);
  }, []);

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
        onDurationChange={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d)) setDuration(d);
        }}
      />
      <div data-sound={playing ? "on" : "off"} className="contents">
        {children}
      </div>
    </SoundContext>
  );
}

// Sound-wave toggle bars: each plays its own rhythm while on. Off, they keep
// a low, uneven wave (so it never reads as a "more" ellipsis) that rises a
// little on hover.
const wave = [
  {
    anim: "animate-[eq_0.8s_ease-in-out_infinite]",
    rest: "scale-y-30 group-hover:scale-y-45",
  },
  {
    anim: "animate-[eq_1.1s_ease-in-out_-0.4s_infinite]",
    rest: "scale-y-55 group-hover:scale-y-85",
  },
  {
    anim: "animate-[eq_0.7s_ease-in-out_-0.2s_infinite]",
    rest: "scale-y-40 group-hover:scale-y-60",
  },
  {
    anim: "animate-[eq_1s_ease-in-out_-0.7s_infinite]",
    rest: "scale-y-20 group-hover:scale-y-30",
  },
];

/**
 * Music on/off as a tiny sound wave instead of a play icon. Off, the four
 * bars sit still in a low, dimmed wave (hover lifts it a little); on, they
 * dance to their own rhythms.
 */
export function SoundToggle({ className }: { className?: string }) {
  const { playing, toggle } = useSound();
  const label = playing ? "Desligar música" : "Ligar música";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={label}
      title={label}
      className={cn(
        "group flex h-9 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] transition-colors hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-lime",
        playing ? "text-text-hi" : "text-nav/70 hover:text-text-hi",
        className,
      )}
    >
      <span aria-hidden="true" className="flex h-3.5 items-center gap-[2.5px]">
        {wave.map((bar) => (
          <span
            key={bar.anim}
            className={cn(
              "h-full w-[2.5px] rounded-full bg-current transition-[scale] duration-300 ease-out",
              playing ? cn(bar.anim, "motion-reduce:animate-none") : bar.rest,
            )}
          />
        ))}
      </span>
    </button>
  );
}

const mmss = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// Equalizer bars: animation while playing, resting height while paused.
const bars = [
  { anim: "animate-[eq_0.9s_ease-in-out_infinite]", rest: "scale-y-40" },
  {
    anim: "animate-[eq_0.7s_ease-in-out_-0.3s_infinite]",
    rest: "scale-y-75",
  },
  {
    anim: "animate-[eq_1.1s_ease-in-out_-0.6s_infinite]",
    rest: "scale-y-55",
  },
];

const roundButton =
  "flex shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

/**
 * Flat player for the site's track: title, elapsed time and a thin progress
 * line on top; back 10s, play/pause, forward 10s and volume below. The three
 * bars by the title move only while the music plays.
 */
export function MiniPlayer({ className }: { className?: string }) {
  const { playing, time, duration, volume, toggle, seek, setVolume } =
    useSound();
  const progress = duration ? Math.min(time / duration, 1) : 0;

  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-[4px] border border-divider bg-island p-4",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-4 shrink-0 items-end gap-[2px]"
        >
          {bars.map((bar) => (
            <span
              key={bar.anim}
              className={cn(
                "h-full w-[3px] origin-bottom rounded-full",
                playing
                  ? cn(bar.anim, "bg-text-hi motion-reduce:animate-none")
                  : cn(bar.rest, "bg-text-mid"),
              )}
            />
          ))}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-[15px]/[1.3] font-semibold text-text-hi">
            Night Drive (Aero Mix)
          </span>
          <span className="text-[13px]/[1.4] text-text-mid tabular-nums">
            Som do site · {mmss(time)} / {mmss(duration)}
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="h-[3px] rounded-full bg-white/10">
        <div
          className="h-full origin-left rounded-full bg-text-hi"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Voltar 10 segundos"
            onClick={() => seek(-10)}
            className={cn(
              roundButton,
              "size-9 text-text-mid hover:bg-white/8 hover:text-text-hi",
            )}
          >
            <Icon name="skip-back" className="size-[15px]" />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pausar música" : "Tocar música"}
            aria-pressed={playing}
            onClick={toggle}
            className={cn(
              roundButton,
              "size-11 bg-text-hi text-void hover:bg-white",
            )}
          >
            <Icon
              name={playing ? "pause" : "play"}
              className={cn(
                "size-[16px] fill-current",
                !playing && "translate-x-px",
              )}
            />
          </button>
          <button
            type="button"
            aria-label="Avançar 10 segundos"
            onClick={() => seek(10)}
            className={cn(
              roundButton,
              "size-9 text-text-mid hover:bg-white/8 hover:text-text-hi",
            )}
          >
            <Icon name="skip-forward" className="size-[15px]" />
          </button>
        </div>

        <label className="flex items-center gap-2 text-text-mid">
          <Icon name="volume" className="size-[16px]" />
          <span className="sr-only">Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="h-4 w-24 cursor-pointer appearance-none bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-text-hi [&::-moz-range-track]:h-[3px] [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-white/15 [&::-webkit-slider-runnable-track]:h-[3px] [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-white/15 [&::-webkit-slider-thumb]:-mt-[4.5px] [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-text-hi"
          />
        </label>
      </div>
    </div>
  );
}
