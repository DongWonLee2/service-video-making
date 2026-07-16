import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill} from "remotion";
import {tokens} from "../design/tokens";

type SafeAreaProps = {
  children: ReactNode;
  style?: CSSProperties;
};

export const SafeArea: React.FC<SafeAreaProps> = ({children, style}) => {
  return (
    <AbsoluteFill
      style={{
        padding: `${tokens.space.safeY}px ${tokens.space.safeX}px`,
        fontFamily:
          '"Noto Sans KR", "Malgun Gothic", "Apple SD Gothic Neo", sans-serif',
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
