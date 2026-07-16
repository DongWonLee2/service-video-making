import type {CSSProperties, ReactNode} from "react";
import {Easing, Interactive, interpolate, useCurrentFrame} from "remotion";
import {tokens} from "../design/tokens";

export const Reveal: React.FC<{
  children: ReactNode;
  delay?: number;
  distance?: number;
  style?: CSSProperties;
}> = ({children, delay = 0, distance = 34, style}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        opacity: interpolate(frame, [delay, delay + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(frame, [delay, delay + 22], [`0px ${distance}px`, "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Kicker: React.FC<{children: ReactNode; dark?: boolean}> = ({children, dark = false}) => (
  <div
    style={{
      background: dark ? "rgba(255,255,255,0.13)" : tokens.color.softTeal,
      borderRadius: 999,
      color: dark ? tokens.color.softTeal : tokens.color.teal,
      display: "inline-flex",
      fontSize: 21,
      fontWeight: 900,
      letterSpacing: "0.1em",
      padding: "11px 18px",
      width: "fit-content",
    }}
  >
    {children}
  </div>
);

export const BrowserMock: React.FC<{
  children: ReactNode;
  delay?: number;
  name: string;
  style?: CSSProperties;
}> = ({children, delay = 0, name, style}) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name={name}
      style={{
        background: tokens.color.white,
        border: `1px solid ${tokens.color.line}`,
        borderRadius: 28,
        boxShadow: "0 34px 90px rgba(21,25,43,0.2)",
        opacity: interpolate(frame, [delay, delay + 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        overflow: "hidden",
        scale: interpolate(frame, [delay, delay + 32], [0.94, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(frame, [delay, delay + 30], ["54px 28px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        ...style,
      }}
    >
      <div
        style={{
          alignItems: "center",
          borderBottom: `1px solid ${tokens.color.line}`,
          display: "flex",
          gap: 9,
          height: 52,
          padding: "0 20px",
        }}
      >
        {[tokens.color.coral, "#F9C74F", tokens.color.teal].map((color) => (
          <span key={color} style={{background: color, borderRadius: "50%", height: 12, width: 12}} />
        ))}
        <span style={{color: tokens.color.muted, fontSize: 17, fontWeight: 750, marginLeft: 12}}>
          your-service.example
        </span>
      </div>
      {children}
    </Interactive.Div>
  );
};

export const FeatureCard: React.FC<{
  delay: number;
  eyebrow: string;
  title: string;
}> = ({delay, eyebrow, title}) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name={`Feature: ${title}`}
      style={{
        background: tokens.color.white,
        border: `2px solid ${tokens.color.line}`,
        borderRadius: 24,
        boxShadow: "0 18px 48px rgba(21,25,43,0.08)",
        opacity: interpolate(frame, [delay, delay + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        padding: "24px 26px",
        scale: interpolate(frame, [delay, delay + 22], [0.84, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div style={{color: tokens.color.teal, fontSize: 18, fontWeight: 900, letterSpacing: "0.08em"}}>
        {eyebrow}
      </div>
      <div style={{fontSize: 30, fontWeight: 900, marginTop: 10}}>{title}</div>
    </Interactive.Div>
  );
};

