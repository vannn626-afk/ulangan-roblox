import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TimelineSegment } from "../timeline";

const renderHighlightedText = (text: string, highlight: string, isPanic: boolean) => {
  if (!highlight || !text.toLowerCase().includes(highlight.toLowerCase())) {
    return <span>{text}</span>;
  }
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);

  return (
    <>
      <span>{before}</span>
      <span style={{ color: isPanic ? "#f87171" : "#facc15" }}>{match}</span>
      <span>{after}</span>
    </>
  );
};

export const ShortsOverlay: React.FC<{
  segment: TimelineSegment;
  isPanic: boolean;
}> = ({ segment, isPanic }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - segment.start);
  const popScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const bubbleScale = spring({
    frame: localFrame - 3,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* Top Roblox System Alert */}
      {isPanic && (
        <div
          style={{
            position: "absolute",
            top: 90,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(185, 28, 28, 0.92)",
              border: "3px solid #fca5a5",
              color: "#ffffff",
              padding: "14px 32px",
              borderRadius: 14,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: 1.5,
              boxShadow: "0 10px 30px rgba(220, 38, 38, 0.55)",
            }}
          >
            [SISTEM] ULANGAN DADAKAN AKTIF
          </div>
        </div>
      )}

      {/* Roblox Classic White Chat Bubble */}
      {segment.bubble && segment.speaker && segment.speaker !== "SYSTEM" && (
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${Math.max(0.01, bubbleScale)})`,
          }}
        >
          <div
            style={{
              position: "relative",
              backgroundColor: "#ffffff",
              color: "#0f172a",
              padding: "20px 34px",
              borderRadius: 24,
              maxWidth: 780,
              boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
              border: "4px solid #cbd5e1",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 24,
                fontWeight: 800,
                color: "#2563eb",
                marginBottom: 6,
                textTransform: "uppercase",
              }}
            >
              {segment.speaker}
            </div>
            <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.2 }}>
              {segment.bubble}
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -18,
                left: "50%",
                transform: "translateX(-50%) rotate(45deg)",
                width: 28,
                height: 28,
                backgroundColor: "#ffffff",
                borderRight: "4px solid #cbd5e1",
                borderBottom: "4px solid #cbd5e1",
              }}
            />
          </div>
        </div>
      )}

      {/* Kinetic Shorts Subtitles */}
      <div
        style={{
          position: "absolute",
          bottom: 210,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${0.86 + popScale * 0.14})`,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.84)",
            color: "#ffffff",
            padding: "22px 34px",
            borderRadius: 24,
            fontSize: 48,
            fontWeight: 900,
            textAlign: "center",
            lineHeight: 1.28,
            textShadow: "0 4px 12px rgba(0,0,0,0.8)",
            border: isPanic
              ? "3px solid rgba(248, 113, 113, 0.85)"
              : "3px solid rgba(255, 255, 255, 0.22)",
          }}
        >
          {renderHighlightedText(segment.text, segment.highlight, isPanic)}
        </div>

        {segment.scene === "cta" && (
          <div
            style={{
              marginTop: 26,
              backgroundColor: "#facc15",
              color: "#0f172a",
              padding: "14px 36px",
              borderRadius: 999,
              fontSize: 34,
              fontWeight: 900,
              boxShadow: "0 8px 24px rgba(250, 204, 21, 0.5)",
            }}
          >
            Komen A, B, atau C di bawah!
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
