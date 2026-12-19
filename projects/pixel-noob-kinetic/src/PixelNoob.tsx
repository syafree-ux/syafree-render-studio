import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const SALMON = "#ff7a66";
const INK = "#f5f2ea";
const BG = "#0b0b0f";

// Deterministic pseudo-random from an index, so every render is identical.
const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Pixels: React.FC = () => {
  const frame = useCurrentFrame();
  const cells = Array.from({length: 90}, (_, i) => i);
  return (
    <>
      {cells.map((i) => {
        const size = 14 + rand(i + 1) * 42;
        const x = rand(i + 101) * 1080;
        const drift = (frame * (0.6 + rand(i + 201) * 1.6)) % 2100;
        const y = 1980 - drift;
        const opacity = 0.12 + rand(i + 301) * 0.5;
        const color = i % 7 === 0 ? SALMON : INK;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              backgroundColor: color,
              opacity,
            }}
          />
        );
      })}
    </>
  );
};

const Line: React.FC<{
  text: string;
  start: number;
  size: number;
  color?: string;
  weight?: number;
}> = ({text, start, size, color = INK, weight = 800}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({
    frame: frame - start,
    fps,
    config: {damping: 16, stiffness: 90, mass: 0.9},
  });
  const opacity = interpolate(frame, [start, start + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(enter, [0, 1], [90, 0]);
  return (
    <div
      style={{
        fontFamily:
          "'DejaVu Sans', 'Liberation Sans', Arial, Helvetica, sans-serif",
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight: 1.08,
        letterSpacing: -1,
        opacity,
        transform: `translateY(${y}px)`,
        textAlign: "center",
        padding: "0 70px",
      }}
    >
      {text}
    </div>
  );
};

export const PixelNoob: React.FC = () => {
  const frame = useCurrentFrame();
  const barWidth = interpolate(frame, [235, 275], [0, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [288, 300], [1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{backgroundColor: BG, opacity: fadeOut}}>
      <Pixels />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 34,
        }}
      >
        <Line text="PowerPoint in 2018." start={15} size={92} />
        <Line text="AI now." start={85} size={150} color={SALMON} />
        <Line text="Still considering" start={155} size={84} />
        <Line text="myself a noob." start={180} size={84} />
        <div
          style={{
            width: barWidth,
            height: 14,
            backgroundColor: SALMON,
            marginTop: 26,
          }}
        />
        <Line text="PIXEL NOOB" start={240} size={64} weight={700} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
