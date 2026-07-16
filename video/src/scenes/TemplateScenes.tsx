import {Easing, Interactive, interpolate, useCurrentFrame} from "remotion";
import {BrowserMock, FeatureCard, Kicker, Reveal} from "../components/VisualPrimitives";
import {SceneShell} from "../components/SceneShell";
import {SCENE_FRAMES} from "../config/video";
import {tokens} from "../design/tokens";

const headlineStyle = {
  fontWeight: 950,
  letterSpacing: "-0.065em",
  lineHeight: 1.04,
} as const;

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell durationInFrames={SCENE_FRAMES.hook} index={1} label="HOOK" tone="ink">
      <div style={{alignItems: "center", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", height: "100%"}}>
        <div style={{display: "flex", flexDirection: "column", gap: 28}}>
          <Reveal delay={2}><Kicker dark>OPEN WITH THE AUDIENCE PROBLEM</Kicker></Reveal>
          <Interactive.Div
            name="Opening headline"
            style={{
              ...headlineStyle,
              fontSize: 124,
              opacity: interpolate(frame, [4, 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
              translate: interpolate(frame, [4, 18], ["0px 60px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }),
            }}
          >
            한 문장으로
            <br /><span style={{color: tokens.color.coral}}>시선을 잡으세요.</span>
          </Interactive.Div>
        </div>
        <div style={{height: 650, position: "relative"}}>
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              style={{
                background: index === 1 ? tokens.color.coral : "rgba(255,255,255,0.1)",
                border: "2px solid rgba(255,255,255,0.18)",
                borderRadius: 36,
                height: 170,
                opacity: interpolate(frame, [10 + index * 8, 24 + index * 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                position: "absolute",
                right: 30 + index * 70,
                rotate: `${-8 + index * 8}deg`,
                top: 80 + index * 150,
                translate: interpolate(frame, [10 + index * 8, 30 + index * 8], ["100px 20px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
                width: 520,
              }}
            />
          ))}
        </div>
      </div>
    </SceneShell>
  );
};

export const ProblemScene: React.FC = () => (
  <SceneShell durationInFrames={SCENE_FRAMES.problem} index={2} label="PROBLEM">
    <div style={{alignItems: "center", display: "grid", gap: 90, gridTemplateColumns: "0.9fr 1.1fr", height: "100%"}}>
      <div style={{display: "grid", gap: 18}}>
        {[
          ["01", "현재 행동"],
          ["02", "사용자 마찰"],
          ["03", "놓치는 가치"],
        ].map(([eyebrow, title], index) => (
          <FeatureCard key={eyebrow} delay={12 + index * 18} eyebrow={eyebrow} title={title} />
        ))}
      </div>
      <div style={{display: "flex", flexDirection: "column", gap: 28}}>
        <Reveal delay={2}><Kicker>MAKE THE COST CONCRETE</Kicker></Reveal>
        <Interactive.Div name="Problem headline" style={{...headlineStyle, fontSize: 92}}>
          문제를 설명하고,
          <br /><span style={{color: tokens.color.teal}}>왜 지금인지</span> 보여주세요.
        </Interactive.Div>
        <Reveal delay={34}>
          <div style={{color: tokens.color.muted, fontSize: 34, fontWeight: 700, lineHeight: 1.45}}>
            검증된 사용자 상황과 짧은 카피만 사용합니다.
          </div>
        </Reveal>
      </div>
    </div>
  </SceneShell>
);

export const SolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell durationInFrames={SCENE_FRAMES.solution} index={3} label="SOLUTION" tone="teal">
      <div style={{display: "grid", gap: 60, gridTemplateColumns: "0.72fr 1.28fr", height: "100%"}}>
        <div style={{display: "flex", flexDirection: "column", justifyContent: "center"}}>
          <Reveal delay={2}><Kicker dark>SHOW THE PRODUCT</Kicker></Reveal>
          <Interactive.Div name="Solution headline" style={{...headlineStyle, fontSize: 82, marginTop: 28}}>
            핵심 흐름을
            <br /><span style={{color: tokens.color.softCoral}}>한 번에 하나씩.</span>
          </Interactive.Div>
          <Reveal delay={44}>
            <div style={{fontSize: 30, fontWeight: 720, lineHeight: 1.5, marginTop: 28, opacity: 0.82}}>
              실제 캡처나 승인된 목업으로<br />입력 → 처리 → 결과를 보여줍니다.
            </div>
          </Reveal>
        </div>
        <div style={{alignItems: "center", display: "flex", justifyContent: "center"}}>
          <BrowserMock delay={8} name="Product demonstration" style={{height: 700, width: 1040}}>
            <div style={{display: "grid", gap: 30, gridTemplateColumns: "0.42fr 0.58fr", height: "calc(100% - 52px)", padding: 34}}>
              <div style={{display: "flex", flexDirection: "column", gap: 18}}>
                {["사용자 입력", "선택 조건", "실행 버튼"].map((label, index) => (
                  <div
                    key={label}
                    style={{
                      background: index === 2 ? tokens.color.teal : tokens.color.paper,
                      border: `2px solid ${index === 2 ? tokens.color.teal : tokens.color.line}`,
                      borderRadius: 18,
                      color: index === 2 ? tokens.color.white : tokens.color.ink,
                      fontSize: 25,
                      fontWeight: 850,
                      opacity: interpolate(frame, [30 + index * 32, 48 + index * 32], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                      padding: "22px 24px",
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>
              <div style={{background: tokens.color.paper, borderRadius: 22, overflow: "hidden", padding: 28}}>
                <div style={{color: tokens.color.muted, fontSize: 21, fontWeight: 800}}>RESULT PREVIEW</div>
                {[0, 1, 2].map((index) => (
                  <div
                    key={index}
                    style={{
                      background: tokens.color.white,
                      border: `2px solid ${index === 0 ? tokens.color.coral : tokens.color.line}`,
                      borderRadius: 18,
                      height: 118,
                      marginTop: 18,
                      opacity: interpolate(frame, [132 + index * 34, 154 + index * 34], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                      padding: 22,
                      translate: interpolate(frame, [132 + index * 34, 158 + index * 34], ["40px 0px", "0px 0px"], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                        easing: Easing.bezier(0.16, 1, 0.3, 1),
                      }),
                    }}
                  >
                    <div style={{background: tokens.color.line, borderRadius: 999, height: 14, width: "74%"}} />
                    <div style={{background: tokens.color.line, borderRadius: 999, height: 12, marginTop: 16, width: "48%"}} />
                  </div>
                ))}
              </div>
            </div>
          </BrowserMock>
        </div>
      </div>
    </SceneShell>
  );
};

export const ProofScene: React.FC = () => (
  <SceneShell durationInFrames={SCENE_FRAMES.proof} index={4} label="PROOF">
    <div style={{alignItems: "center", display: "grid", gap: 80, gridTemplateColumns: "1fr 1fr", height: "100%"}}>
      <div>
        <Reveal delay={2}><Kicker>VERIFY BEFORE YOU CLAIM</Kicker></Reveal>
        <Interactive.Div name="Proof headline" style={{...headlineStyle, fontSize: 90, marginTop: 28}}>
          신뢰할 근거를
          <br /><span style={{color: tokens.color.teal}}>짧고 크게.</span>
        </Interactive.Div>
        <Reveal delay={36}>
          <div style={{color: tokens.color.muted, fontSize: 31, fontWeight: 720, lineHeight: 1.5, marginTop: 26}}>
            수치·후기·화면은 확인된 자료로만 교체하세요.
          </div>
        </Reveal>
      </div>
      <div style={{display: "grid", gap: 20, gridTemplateColumns: "1fr 1fr"}}>
        {[
          ["TBD", "검증된 지표"],
          ["TBD", "고객 근거"],
          ["TBD", "제품 범위"],
          ["TBD", "출처 표시"],
        ].map(([value, label], index) => (
          <Reveal key={label} delay={18 + index * 16}>
            <div style={{background: tokens.color.white, border: `2px solid ${tokens.color.line}`, borderRadius: 28, minHeight: 210, padding: 30}}>
              <div style={{color: tokens.color.coral, fontSize: 64, fontWeight: 950}}>{value}</div>
              <div style={{color: tokens.color.muted, fontSize: 25, fontWeight: 800, marginTop: 16}}>{label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </SceneShell>
);

export const ClosingScene: React.FC = () => (
  <SceneShell durationInFrames={SCENE_FRAMES.closing} index={5} label="CTA" tone="ink">
    <div style={{alignItems: "center", display: "flex", flexDirection: "column", height: "100%", justifyContent: "center", textAlign: "center"}}>
      <Reveal delay={2}><Kicker dark>ONE MESSAGE · ONE ACTION</Kicker></Reveal>
      <Interactive.Div name="Closing headline" style={{...headlineStyle, fontSize: 112, marginTop: 30}}>
        핵심 메시지를 남기고
        <br /><span style={{color: tokens.color.coral}}>행동을 요청하세요.</span>
      </Interactive.Div>
      <Reveal delay={42}>
        <div style={{background: tokens.color.white, borderRadius: 999, color: tokens.color.ink, fontSize: 34, fontWeight: 900, marginTop: 42, padding: "20px 34px"}}>
          your-service.example
        </div>
      </Reveal>
    </div>
  </SceneShell>
);

