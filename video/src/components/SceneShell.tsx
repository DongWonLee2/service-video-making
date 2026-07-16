import type {ReactNode} from "react";
import {AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame} from "remotion";
import {tokens} from "../design/tokens";
import {SafeArea} from "./SafeArea";

type SceneShellProps = {
  children: ReactNode;
  durationInFrames: number;
  index: number;
  label: string;
  tone?: "paper" | "ink" | "teal";
};

export const SceneShell: React.FC<SceneShellProps> = ({
  children,
  durationInFrames,
  index,
  label,
  tone = "paper",
}) => {
  const frame = useCurrentFrame();
  const dark = tone !== "paper";
  const background =
    tone === "ink" ? tokens.color.ink : tone === "teal" ? tokens.color.teal : tokens.color.paper;
  const foreground = dark ? tokens.color.white : tokens.color.ink;

  return (
    <AbsoluteFill style={{background, color: foreground, overflow: "hidden"}}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${dark ? "rgba(255,255,255,0.2)" : "rgba(21,25,43,0.12)"} 1.5px, transparent 1.5px)`,
          backgroundSize: "36px 36px",
          maskImage: "linear-gradient(135deg, black, transparent 72%)",
          opacity: 0.5,
        }}
      />
      <div
        style={{
          background: tone === "ink" ? tokens.color.coral : tokens.color.softCoral,
          borderRadius: "50%",
          height: 720,
          opacity: dark ? 0.2 : 0.75,
          position: "absolute",
          right: -340,
          scale: interpolate(frame, [0, durationInFrames], [0.88, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          top: -400,
          width: 720,
        }}
      />
      <Interactive.Div
        name="Scene header"
        style={{
          alignItems: "center",
          display: "flex",
          fontSize: 21,
          fontWeight: 850,
          justifyContent: "space-between",
          left: 72,
          letterSpacing: "0.03em",
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          position: "absolute",
          right: 72,
          top: 48,
          zIndex: 20,
        }}
      >
        <div style={{alignItems: "center", display: "flex", gap: 16}}>
          <span style={{color: dark ? tokens.color.softCoral : tokens.color.coral, fontSize: 29, fontWeight: 950}}>
            YOUR SERVICE
          </span>
          <span style={{opacity: 0.64}}>SERVICE INTRO TEMPLATE</span>
        </div>
        <div style={{alignItems: "center", display: "flex", gap: 16}}>
          <span style={{opacity: 0.72}}>{label}</span>
          <span
            style={{
              background: dark ? "rgba(255,255,255,0.15)" : tokens.color.white,
              borderRadius: 999,
              padding: "8px 14px",
            }}
          >
            {String(index).padStart(2, "0")}
          </span>
        </div>
      </Interactive.Div>
      <SafeArea style={{paddingTop: 132}}>{children}</SafeArea>
    </AbsoluteFill>
  );
};

