import { useRef } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { PlayerSpec } from "@/data/plugins/videoPlayer";
import { PlayerControls, TONE_BG_CLASS } from "./PlayerControls";
import { usePlayback } from "./usePlayback";
import { usePoster } from "./usePoster";

/** Cartão com player de vídeo: `<video>` com poster gerado em canvas e controles próprios. */
export function VideoPlayerCard({ spec }: { spec: PlayerSpec }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const poster = usePoster();
  const playback = usePlayback(spec);

  return (
    <Card title={spec.title}>
      <div ref={stageRef} className="relative overflow-hidden rounded-ds-md bg-ds-surface-black">
        <video
          poster={poster}
          muted
          playsInline
          preload="none"
          aria-label={spec.title}
          className="aspect-video w-full object-cover"
        />
        {spec.provider ? (
          <span className="absolute start-3 top-3 rounded-ds-sm bg-ds-ink/70 px-2 py-0.5 font-ds-text text-ds-fine-print text-ds-on-dark">
            {spec.provider}
          </span>
        ) : null}
        {!playback.playing ? (
          <button
            type="button"
            aria-label={`Play ${spec.title}`}
            onClick={playback.toggle}
            className={`absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-ds-full text-3xl text-ds-on-primary shadow-ds-product focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-on-dark ${TONE_BG_CLASS[spec.tone]}`}
          >
            <Icon name="tabler:player-play-filled" />
          </button>
        ) : null}
        <PlayerControls
          title={spec.title}
          tone={spec.tone}
          playing={playback.playing}
          muted={playback.muted}
          time={playback.time}
          durationSeconds={spec.durationSeconds}
          onToggle={playback.toggle}
          onSeek={playback.seek}
          onToggleMute={playback.toggleMute}
          onFullscreen={() => void stageRef.current?.requestFullscreen?.()}
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ds-ink/80 to-transparent pt-6"
        />
      </div>
    </Card>
  );
}

/** Cartão com player de áudio: apenas a barra de controles. */
export function AudioPlayerCard({ spec }: { spec: PlayerSpec }) {
  const playback = usePlayback(spec);
  return (
    <Card title={spec.title}>
      <div className="rounded-ds-md bg-ds-ink">
        <PlayerControls
          title={spec.title}
          tone={spec.tone}
          playing={playback.playing}
          muted={playback.muted}
          time={playback.time}
          durationSeconds={spec.durationSeconds}
          onToggle={playback.toggle}
          onSeek={playback.seek}
          onToggleMute={playback.toggleMute}
        />
      </div>
    </Card>
  );
}
