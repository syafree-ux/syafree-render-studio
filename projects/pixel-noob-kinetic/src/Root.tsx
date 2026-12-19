import React from "react";
import {Composition} from "remotion";
import {PixelNoob} from "./PixelNoob";

export const Root: React.FC = () => {
  return (
    <Composition
      id="PixelNoob"
      component={PixelNoob}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
