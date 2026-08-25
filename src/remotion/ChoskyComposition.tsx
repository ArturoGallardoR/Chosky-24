import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const ChoskyComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const glitch = Math.sin(frame * 0.6) * 2;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(600px 400px at 50% 0%, #6B0A3C 0%, #880B4C 30%, #220A40 65%, #0C0C11 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Syne, sans-serif",
      }}
    >
      <div style={{ transform: `scale(${interpolate(frame, [0, 20], [0.9, 1], { extrapolateRight: "clamp" })})`, filter: `drop-shadow(0 0 ${10 + Math.sin(frame * 0.2) * 4}px rgba(248,0,128,0.45))` }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            color: "#FBF7FC",
            position: "relative",
            textAlign: "center",
          }}
        >
          <span style={{ display: "block", transform: `translateX(${glitch}px)`, opacity: 0.95 }}>CHOSKY</span>
          <span
            style={{
              display: "block",
              fontSize: 26,
              letterSpacing: "0.42em",
              marginTop: 6,
              color: "#F80080",
              transform: `translateX(${-glitch}px)`,
            }}
          >
            24
          </span>
          <div
            style={{
              position: "absolute",
              inset: 0,
              color: "#00A0F8",
              opacity: 0.35,
              transform: `translateX(${4}px)`,
              mixBlendMode: "screen",
              pointerEvents: "none",
            }}
            aria-hidden
          >
            CHOSKY
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              color: "#F80080",
              opacity: 0.35,
              transform: `translateX(${-4}px)`,
              mixBlendMode: "screen",
            }}
            aria-hidden
          >
            CHOSKY
          </div>
        </div>

        <div
          style={{
            marginTop: 18,
            height: 2,
            background: "rgba(251,247,252,0.12)",
            overflow: "hidden",
          }}
        >
          <div style={{ width: `${progress * 100}%`, height: "100%", background: "#F80080", transition: "width 0.1s linear" }} />
        </div>
        <div style={{ marginTop: 10, fontFamily: "JetBrains Mono, monospace", fontSize: 9, letterSpacing: "0.3em", color: "rgba(251,247,252,0.55)", textAlign: "center" }}>
          CHOSKY 24 — MULTIMEDIA DESIGN • {Math.round(progress * 100)}%
        </div>
      </div>
    </AbsoluteFill>
  );
};
