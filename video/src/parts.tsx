import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, F_BODY, F_DISPLAY, F_MONO } from "./theme";
import { Arrow, Tag } from "./ui";

export const SceneHeading: React.FC<{
  tag: string;
  tagBg?: string;
  title: React.ReactNode;
  right?: React.ReactNode;
  top?: number;
  titleSize?: number;
  left?: number;
}> = ({ tag, tagBg = C.pink, title, right, top = 84, titleSize = 50, left = 64 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 17, stiffness: 140 } });
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        right: 64,
        zIndex: 60,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 24,
        opacity: Math.min(1, s),
        transform: `translateY(${(1 - s) * 14}px)`,
      }}
    >
      <div>
        <Tag bg={tagBg} size={16} style={{ marginBottom: 12 }}>
          {tag}
        </Tag>
        <div
          style={{
            fontFamily: F_DISPLAY,
            fontSize: titleSize,
            lineHeight: 0.94,
            letterSpacing: "0.004em",
            color: C.ink,
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </div>
      </div>
      {right ? <div style={{ flexShrink: 0, paddingBottom: 4 }}>{right}</div> : null}
    </div>
  );
};

export const MonoNote: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      fontFamily: F_MONO,
      fontWeight: 600,
      fontSize: 15.5,
      letterSpacing: "0.03em",
      color: C.softInk,
      textTransform: "uppercase",
      ...style,
    }}
  >
    {children}
  </div>
);

export const MiniPill: React.FC<{
  children: React.ReactNode;
  bg?: string;
  color?: string;
  style?: React.CSSProperties;
  size?: number;
}> = ({ children, bg = C.cream, color = C.ink, style, size = 14 }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      background: bg,
      color,
      border: `2px solid ${C.ink}`,
      borderRadius: 999,
      padding: `${Math.round(size * 0.34)}px ${Math.round(size * 0.8)}px`,
      fontFamily: F_MONO,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: "0.03em",
      lineHeight: 1,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </span>
);

/* ------------------------------------------------------------------ */
/* Custom fix icons (thick black strokes)                              */
/* ------------------------------------------------------------------ */
export const FixIcon: React.FC<{ kind: "flag" | "circuit" | "prune" | "alert"; size?: number }> = ({ kind, size = 72 }) => {
  const sw = 5.5;
  const common = { stroke: C.ink, strokeWidth: sw, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  if (kind === "flag") {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80">
        <path d="M20 68V13" {...common} />
        <path d="M20 16H60L51 30L60 44H20" fill={C.cream} {...common} />
        <path d="M30 31L36.5 37.5L46 25" {...common} stroke={C.ink} strokeWidth={5} />
      </svg>
    );
  }
  if (kind === "circuit") {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80">
        <path d="M26 28V56M26 28H38M26 42H36" {...common} />
        <path d="M54 52V24M54 52H42M54 38H44" {...common} />
        <circle cx="26" cy="18" r="6" fill={C.cream} {...common} />
        <circle cx="54" cy="62" r="6" fill={C.cream} {...common} />
        <path d="M40 12L30 40H42L36 68" {...common} stroke={C.cream} strokeWidth={9} />
        <path d="M40 12L30 40H42L36 68" {...common} strokeWidth={4.5} />
      </svg>
    );
  }
  if (kind === "prune") {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80">
        <circle cx="20" cy="56" r="9" fill={C.cream} {...common} />
        <circle cx="20" cy="24" r="9" fill={C.cream} {...common} />
        <path d="M27 29L64 56M27 51L64 24" {...common} />
        <path d="M40 40H44M48 40H52" {...common} strokeWidth={4.5} />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 80 80">
      <path d="M40 11L71 65H9L40 11Z" fill={C.cream} {...common} />
      <path d="M40 31V48" {...common} strokeWidth={6.5} />
      <circle cx="40" cy="57" r="3.8" fill={C.ink} />
    </svg>
  );
};

export const FixCard: React.FC<{
  idx: number;
  n: string;
  title: string;
  desc: string;
  chip: React.ReactNode;
  accent: string;
  icon: "flag" | "circuit" | "prune" | "alert";
  rotate?: number;
  delay: number;
}> = ({ idx, n, title, desc, chip, accent, icon, rotate = 0, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 130, mass: 0.8 } });
  return (
    <div
      style={{
        position: "absolute",
        left: idx % 2 === 0 ? 60 : 952,
        top: idx < 2 ? 224 : 568,
        width: 876,
        height: 320,
        opacity: Math.min(1, s * 1.4),
        transform: `rotate(${rotate + (1 - s) * 5}deg) translateY(${(1 - s) * 46}px) scale(${0.84 + 0.16 * s})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: C.cream,
          border: `3px solid ${C.ink}`,
          borderRadius: 18,
          boxShadow: `9px 9px 0 ${C.ink}`,
          padding: "26px 28px 24px",
          display: "flex",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            flexShrink: 0,
            background: accent,
            border: `3px solid ${C.ink}`,
            borderRadius: 18,
            boxShadow: `4px 4px 0 ${C.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "rotate(-2deg)",
          }}
        >
          <FixIcon kind={icon} size={76} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <span style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 19, letterSpacing: "0.04em", color: C.ink }}>
              <span style={{ background: accent, padding: "2px 8px", borderRadius: 6, border: "2px solid #191919", marginRight: 8 }}>{n}</span>
              {icon === "flag" ? "STOP THE VICTORY LAP" : icon === "circuit" ? "BREAK STAGNANT LOOPS" : icon === "prune" ? "SHRINK RAW DUMPS" : "STOP HIDING FAILURES"}
            </span>
          </div>
          <div style={{ fontFamily: F_DISPLAY, fontSize: 37, lineHeight: 0.98, marginTop: 12, color: C.ink, letterSpacing: "0.004em" }}>{title}</div>
          <div style={{ fontFamily: F_BODY, fontWeight: 500, fontSize: 19.5, lineHeight: 1.34, color: "#34322F", marginTop: 10 }}>{desc}</div>
          <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>{chip}</div>
        </div>
      </div>
    </div>
  );
};

export const EvidenceChip: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg = C.yellowSoft }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: bg,
      border: `2px solid ${C.ink}`,
      borderRadius: 999,
      padding: "5px 13px",
      fontFamily: F_MONO,
      fontWeight: 700,
      fontSize: 14.5,
      letterSpacing: "0.02em",
      color: C.ink,
      whiteSpace: "nowrap",
    }}
  >
    <Arrow size={17} color={C.ink} stroke={3} />
    {children}
  </span>
);
