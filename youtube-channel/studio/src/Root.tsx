import { Composition } from "remotion";
import { Episode } from "./Episode";
import { Thumbnail } from "./Thumbnail";
import episode from "./episode.json";
import { Cartoon } from "./cartoon/Cartoon";
import cartoon from "./cartoon/data.json";
import type { EpisodeData } from "./types";

const data = episode as unknown as EpisodeData;
const total = Math.max(30, data.scenes.reduce((s, sc) => s + sc.frames, 0));

export const Root: React.FC = () => (
  <>
    <Composition
      id="Episode"
      component={Episode}
      durationInFrames={total}
      fps={data.fps}
      width={1920}
      height={1080}
      defaultProps={{ data }}
    />
    <Composition
      id="Cartoon"
      component={Cartoon}
      durationInFrames={cartoon.frames}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="Thumbnail"
      component={Thumbnail}
      durationInFrames={1}
      fps={30}
      width={1280}
      height={720}
      defaultProps={{ thumb: data.thumbnail }}
    />
  </>
);
