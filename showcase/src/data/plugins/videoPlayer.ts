export type PlayerTone = "success" | "info" | "warning" | "danger" | "secondary";

export type PlayerSpec = {
  id: string;
  title: string;
  kind: "video" | "audio";
  /** Rótulo do provedor exibido no canto do vídeo (YouTube/Vimeo no original). */
  provider?: string;
  tone: PlayerTone;
  autoplay?: boolean;
  loop?: boolean;
  /** Duração simulada, em segundos. */
  durationSeconds: number;
};

export const VIDEO_PLAYERS: PlayerSpec[] = [
  { id: "mp4", title: "Basic MP4 Video Player", kind: "video", tone: "success", durationSeconds: 52 },
  {
    id: "autoplay",
    title: "Autoplay (muted), Loop Video Player",
    kind: "video",
    tone: "info",
    autoplay: true,
    loop: true,
    durationSeconds: 52,
  },
  { id: "youtube", title: "YouTube Video Player", kind: "video", provider: "YouTube", tone: "warning", durationSeconds: 212 },
  { id: "vimeo", title: "Vimeo Video Player", kind: "video", provider: "Vimeo", tone: "danger", durationSeconds: 96 },
  { id: "audio", title: "Audio Player", kind: "audio", tone: "secondary", durationSeconds: 184 },
];

export const POSTER_SIZE = { width: 640, height: 360 } as const;
export const SECONDS_PER_MINUTE = 60;
export const PLAYBACK_TICK_MS = 250;
