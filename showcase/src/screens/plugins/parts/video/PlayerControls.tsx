import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";
import { SECONDS_PER_MINUTE, type PlayerTone } from "@/data/plugins/videoPlayer";

export const TONE_ACCENT_CLASS: Record<PlayerTone, string> = {
  success: "accent-ds-success",
  info: "accent-ds-info",
  warning: "accent-ds-warning",
  danger: "accent-ds-danger",
  secondary: "accent-ds-secondary",
};

export const TONE_BG_CLASS: Record<PlayerTone, string> = {
  success: "bg-ds-success",
  info: "bg-ds-info",
  warning: "bg-ds-warning",
  danger: "bg-ds-danger",
  secondary: "bg-ds-secondary",
};

export function formatTime(totalSeconds: number): string {
  const whole = Math.floor(totalSeconds);
  const minutes = Math.floor(whole / SECONDS_PER_MINUTE);
  const seconds = whole % SECONDS_PER_MINUTE;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

type PlayerControlsProps = {
  title: string;
  tone: PlayerTone;
  playing: boolean;
  muted: boolean;
  time: number;
  durationSeconds: number;
  onToggle: () => void;
  onSeek: (seconds: number) => void;
  onToggleMute: () => void;
  /** Mostra o botão de tela cheia (vídeo). */
  onFullscreen?: () => void;
  className?: string;
};

const BUTTON_CLASS =
  "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-ds-sm text-lg hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ds-primary-on-dark";

/** Barra de controles (play, posição, tempo, volume e tela cheia) usada por vídeo e áudio. */
export function PlayerControls(props: PlayerControlsProps) {
  const { title, tone, playing, muted, time, durationSeconds, className } = props;
  return (
    <div className={cn("flex items-center gap-2 px-3 py-2 text-ds-on-dark", className)}>
      <button type="button" className={BUTTON_CLASS} aria-label={`${playing ? "Pause" : "Play"} ${title}`} onClick={props.onToggle}>
        <Icon name={playing ? "tabler:player-pause-filled" : "tabler:player-play-filled"} />
      </button>
      <span className="w-24 shrink-0 text-center font-ds-text text-ds-fine-print tabular-nums">
        {formatTime(time)} / {formatTime(durationSeconds)}
      </span>
      <input
        type="range"
        aria-label={`Seek ${title}`}
        min={0}
        max={durationSeconds}
        step={1}
        value={Math.floor(time)}
        onChange={(event) => props.onSeek(Number(event.target.value))}
        className={cn("h-1 min-w-0 flex-1 cursor-pointer", TONE_ACCENT_CLASS[tone])}
      />
      <button
        type="button"
        className={BUTTON_CLASS}
        aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
        aria-pressed={muted}
        onClick={props.onToggleMute}
      >
        <Icon name={muted ? "tabler:volume-off" : "tabler:volume"} />
      </button>
      {props.onFullscreen ? (
        <button type="button" className={BUTTON_CLASS} aria-label={`Fullscreen ${title}`} onClick={props.onFullscreen}>
          <Icon name="tabler:maximize" />
        </button>
      ) : null}
    </div>
  );
}
