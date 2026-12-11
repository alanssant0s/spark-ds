import { VIDEO_PLAYERS } from "@/data/plugins/videoPlayer";
import { AudioPlayerCard, VideoPlayerCard } from "./parts/video/VideoPlayerCard";

export default function VideoPlayerScreen() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {VIDEO_PLAYERS.map((spec) =>
        spec.kind === "audio" ? <AudioPlayerCard key={spec.id} spec={spec} /> : <VideoPlayerCard key={spec.id} spec={spec} />,
      )}
    </div>
  );
}
