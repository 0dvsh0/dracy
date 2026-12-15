import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, Sequence } from "remotion";
import { SCENES } from "./timing";
import { loadFonts } from "./fonts";
import {
  FixesScene,
  HookScene,
  SmokingGunScene,
  StaircaseScene,
  ToolsTrapScene,
  TotalsScene,
  V2ProofScene,
} from "./scenes";
import { C } from "./theme";

const SCENE_COMPONENTS: Record<string, React.FC<{ duration: number }>> = {
  hook: HookScene,
  "smoking-gun": SmokingGunScene,
  "tools-trap": ToolsTrapScene,
  staircase: StaircaseScene,
  fixes: FixesScene,
  "v2-proof": V2ProofScene,
  totals: TotalsScene,
};

export const DemoVideo: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading brand fonts"));
  useEffect(() => {
    loadFonts()
      .then(() => continueRender(handle))
      .catch((err) => {
        console.error("Font loading failed", err);
        continueRender(handle);
      });
  }, [handle]);
  return (
    <AbsoluteFill style={{ backgroundColor: C.paper }}>
      {SCENES.map((scene) => {
        const Cmp = SCENE_COMPONENTS[scene.id];
        return (
          <Sequence key={scene.id} from={scene.start} durationInFrames={scene.duration}>
            <Cmp duration={scene.duration} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
