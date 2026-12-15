import { Composition } from "remotion";
import { DemoVideo } from "./DemoVideo";
import { FPS, TOTAL_FRAMES } from "./timing";

export const Root = () => {
  return (
    <Composition
      id="DemoVideo"
      component={DemoVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
