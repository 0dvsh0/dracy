import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, F_BODY, F_DISPLAY, F_MONO } from "./theme";
import { CUES } from "./timing";

/* ------------------------------------------------------------------ */
/* Camera poses                                                        */
/* ------------------------------------------------------------------ */
export type Pose = { at: number; scale: number; ox: number; oy: number };

export const poseAt = (poses: Pose[], p: number): Pose => {
  if (p <= poses[0].at) return poses[0];
  for (let i = 1; i < poses.length; i++) {
    if (p <= poses[i].at) {
      const a = poses[i - 1];
      const b = poses[i];
      const t = Easing.inOut(Easing.cubic)((p - a.at) / Math.max(0.0001, b.at - a.at));
      return {
        at: p,
        scale: a.scale + (b.scale - a.scale) * t,
        ox: a.ox + (b.ox - a.ox) * t,
        oy: a.oy + (b.oy - a.oy) * t,
      };
    }
  }
  return poses[poses.length - 1];
};

export const sp = (
  frame: number,
  fps: number,
  start: number,
  config: Partial<{ damping: number; stiffness: number; mass: number }> = {}
) => spring({ frame: frame - start, fps, config: { damping: 15, stiffness: 130, ...config } });

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ------------------------------------------------------------------ */
/* Small brand atoms                                                   */
/* ------------------------------------------------------------------ */
export const DotGrid: React.FC<{
  style?: React.CSSProperties;
  step?: number;
  dot?: number;
  color?: string;
}> = ({ style, step = 20, dot = 2.6, color = C.ink }) => (
  <div
    style={{
      position: "absolute",
      backgroundImage: `radial-gradient(circle, ${color} ${dot}px, transparent ${dot + 0.6}px)`,
      backgroundSize: `${step}px ${step}px`,
      ...style,
    }}
  />
);

export const Arrow: React.FC<{ size?: number; color?: string; stroke?: number; style?: React.CSSProperties }> = ({
  size = 44,
  color = C.ink,
  stroke = 5,
  style,
}) => (
  <svg width={size} height={size * 0.55} viewBox="0 0 52 30" fill="none" style={{ display: "block", flexShrink: 0, ...style }}>
    <path d="M3 15H46" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    <path d="M34 3L47 15L34 27" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Check: React.FC<{ size?: number; color?: string; stroke?: number; bg?: string }> = ({
  size = 34,
  color = C.ink,
  stroke = 4.5,
  bg = "transparent",
}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: "block", flexShrink: 0 }}>
    {bg !== "transparent" && <circle cx="20" cy="20" r="18" fill={bg} stroke={C.ink} strokeWidth="3" />}
    <path d="M8 21L16.5 29.5L32 10.5" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export const Sparkle: React.FC<{ size?: number; color?: string; stroke?: number; style?: React.CSSProperties }> = ({
  size = 48,
  color = C.yellow,
  stroke = 3.2,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: "block", flexShrink: 0, ...style }}>
    <path
      d="M32 3C35 19 45 29 61 32C45 35 35 45 32 61C29 45 19 35 3 32C19 29 29 19 32 3Z"
      fill={color}
      stroke={C.ink}
      strokeWidth={stroke}
      strokeLinejoin="round"
    />
  </svg>
);

export const StarBurst: React.FC<{
  size?: number;
  fill?: string;
  points?: number;
  inner?: number;
  rotate?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  stroke?: number;
  shadow?: boolean;
}> = ({ size = 200, fill = C.yellow, points = 14, inner = 0.78, rotate = 0, style, children, stroke = 3.5, shadow = true }) => {
  const pts: string[] = [];
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const ang = (Math.PI * 2 * i) / total - Math.PI / 2;
    const r = i % 2 === 0 ? 48 : 48 * inner;
    pts.push(`${50 + r * Math.cos(ang)},${50 + r * Math.sin(ang)}`);
  }
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0, ...style }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, transform: `rotate(${rotate}deg)`, overflow: "visible" }}>
        <polygon
          points={pts.join(" ")}
          fill={fill}
          stroke={C.ink}
          strokeWidth={stroke}
          strokeLinejoin="round"
          style={shadow ? { filter: `drop-shadow(4px 4px 0 ${C.ink})` } : undefined}
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `rotate(${rotate}deg)`, textAlign: "center", lineHeight: 0.9, padding: 0 }}>
        {children}
      </div>
    </div>
  );
};

export const Tag: React.FC<{
  children: React.ReactNode;
  bg?: string;
  color?: string;
  style?: React.CSSProperties;
  size?: number;
  rotate?: number;
}> = ({ children, bg = C.lime, color = C.ink, style, size = 18, rotate = 0 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: bg,
      color,
      border: `2.5px solid ${C.ink}`,
      borderRadius: 999,
      padding: `${Math.round(size * 0.42)}px ${Math.round(size * 0.95)}px`,
      fontFamily: F_BODY,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: "0.085em",
      lineHeight: 1,
      textTransform: "uppercase",
      boxShadow: `3px 3px 0 ${C.ink}`,
      transform: `rotate(${rotate}deg)`,
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* Sentry-inspired paper canvas + nav                                  */
/* ------------------------------------------------------------------ */
const NAV_ITEMS: Array<{ id: string; label: string }> = [
  { id: "smoking-gun", label: "THE SMOKING GUN" },
  { id: "tools-trap", label: "THE TOOLS TRAP" },
  { id: "staircase", label: "THE TIMELINE" },
  { id: "fixes", label: "THE FIX" },
  { id: "v2-proof", label: "THE PROOF" },
  { id: "totals", label: "THE RECAP" },
];

export const TopNav: React.FC<{ active?: string; step: number; dark?: boolean }> = ({ active, step, dark = false }) => {
  const ink = dark ? C.cream : C.ink;
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 74,
        padding: "0 56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 90,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Img src={staticFile(dark ? "img/sentry-logo-light.svg" : "img/sentry-logo.svg")} style={{ height: 27, display: "block" }} />
        <div style={{ width: 2, height: 30, background: ink, opacity: 0.8 }} />
        <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 11.5, letterSpacing: "0.09em", lineHeight: 1.25, color: ink }}>
          AGENT TRACING
          <br />
          CHALLENGE
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {NAV_ITEMS.map((it) => {
          const on = active === it.id;
          return (
            <div
              key={it.id}
              style={{
                fontFamily: F_BODY,
                fontWeight: 800,
                fontSize: 13.5,
                letterSpacing: "0.055em",
                padding: "8px 12px",
                borderRadius: 999,
                background: on ? C.ink : "transparent",
                color: on ? (dark ? C.cream : C.cream) : ink,
                whiteSpace: "nowrap",
              }}
            >
              {it.label}
            </div>
          );
        })}
      </div>
      <div
        style={{
          background: C.pink,
          color: C.ink,
          border: `2.5px solid ${C.ink}`,
          borderRadius: 999,
          padding: "8px 16px",
          fontFamily: F_BODY,
          fontWeight: 800,
          fontSize: 13.5,
          letterSpacing: "0.06em",
          boxShadow: `3px 3px 0 ${C.ink}`,
          whiteSpace: "nowrap",
        }}
      >
        {String(step).padStart(2, "0")} / 07
      </div>
    </div>
  );
};

export const PaperBg: React.FC<{
  children?: React.ReactNode;
  bg?: string;
  grain?: boolean;
}> = ({ children, bg = C.paper, grain = true }) => (
  <AbsoluteFill style={{ background: bg, color: C.ink, fontFamily: F_BODY, overflow: "hidden" }}>
    {grain && (
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.035,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
          pointerEvents: "none",
        }}
      />
    )}
    {children}
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ */
/* Window-chrome product frame                                         */
/* ------------------------------------------------------------------ */
export const BrowserWindow: React.FC<{
  img?: string;
  url: string;
  width: number;
  bodyH: number;
  left: number;
  top: number;
  poses?: Pose[];
  progress?: number;
  rotate?: number;
  shadow?: string;
  backing?: string | null;
  backingRotate?: number;
  zIndex?: number;
  chromeH?: number;
  badge?: string;
  children?: React.ReactNode;
  zoomChildren?: React.ReactNode;
  opacity?: number;
  imgStyle?: React.CSSProperties;
  bodyBg?: string;
  style?: React.CSSProperties;
}> = ({
  img,
  url,
  width,
  bodyH,
  left,
  top,
  poses,
  progress = 0,
  rotate = 0,
  shadow = C.ink,
  backing = null,
  backingRotate = 2,
  zIndex = 10,
  chromeH = 46,
  badge = "SENTRY",
  children,
  zoomChildren,
  opacity = 1,
  imgStyle,
  bodyBg = C.dark,
  style,
}) => {
  const pose = poses && poses.length ? poseAt(poses, progress) : { at: 0, scale: 1, ox: 50, oy: 50 };
  return (
    <div style={{ position: "absolute", left, top, width, height: chromeH + bodyH, zIndex, opacity, ...style }}>
      {backing && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: backing,
            border: `3px solid ${C.ink}`,
            borderRadius: 20,
            transform: `translate(16px, 15px) rotate(${backingRotate}deg)`,
            zIndex: 0,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: bodyBg,
          border: `3px solid ${C.ink}`,
          borderRadius: 18,
          boxShadow: `11px 11px 0 ${shadow}`,
          transform: `rotate(${rotate}deg)`,
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        {/* chrome */}
        <div
          style={{
            height: chromeH,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "0 16px",
            background: "#221C33",
            borderBottom: "2px solid #352D4E",
          }}
        >
          <span style={{ display: "flex", gap: 7, flexShrink: 0 }}>
            {[C.pink, C.yellow, C.lime].map((c) => (
              <i key={c} style={{ width: 13, height: 13, borderRadius: 999, background: c, border: "2px solid #0F0B1A", display: "block" }} />
            ))}
          </span>
          <div
            style={{
              flex: 1,
              minWidth: 0,
              height: 28,
              background: "#120E1E",
              border: "1.5px solid #352D4E",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
              gap: 8,
              overflow: "hidden",
            }}
          >
            <svg width="11" height="13" viewBox="0 0 11 13" style={{ flexShrink: 0 }}>
              <rect x="1" y="5.5" width="9" height="6.5" rx="1.6" fill={C.lime} stroke="#0F0B1A" strokeWidth="1.4" />
              <path d="M3 5.5V4a2.5 2.5 0 015 0v1.5" fill="none" stroke={C.lime} strokeWidth="1.6" />
            </svg>
            <span
              style={{
                fontFamily: F_MONO,
                fontSize: 16,
                fontWeight: 500,
                color: C.mutText,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                letterSpacing: "0.01em",
              }}
            >
              {url}
            </span>
          </div>
          <div
            style={{
              flexShrink: 0,
              fontFamily: F_MONO,
              fontWeight: 700,
              fontSize: 12.5,
              letterSpacing: "0.09em",
              color: C.dark,
              background: C.lime,
              border: "1.5px solid #0F0B1A",
              borderRadius: 999,
              padding: "5px 10px",
            }}
          >
            {badge}
          </div>
        </div>
        {/* body */}
        <div style={{ position: "relative", width: "100%", height: bodyH, overflow: "hidden", background: bodyBg }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${pose.scale})`,
              transformOrigin: `${pose.ox}% ${pose.oy}%`,
            }}
          >
            {img && (
              <Img
                src={staticFile(`img/${img}`)}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%", display: "block", ...imgStyle }}
              />
            )}
            {zoomChildren}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Subtitle track                                                      */
/* ------------------------------------------------------------------ */
export const SubtitleTrack: React.FC<{ scene: string; frame: number }> = ({ scene, frame }) => {
  const { fps } = useVideoConfig();
  const cues = CUES[scene] || [];
  const idx = cues.findIndex((c) => frame >= c.from && frame < c.to);
  if (idx < 0) return null;
  const cue = cues[idx];
  const local = frame - cue.from;
  const s = spring({ frame: local, fps, config: { damping: 19, stiffness: 190, mass: 0.7 } });
  const fadeOut = clamp01((cue.to - frame) / 4);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 24,
        display: "flex",
        justifyContent: "center",
        zIndex: 120,
        opacity: Math.min(1, s) * fadeOut,
        transform: `translateY(${(1 - s) * 14}px) scale(${0.95 + 0.05 * s})`,
      }}
    >
      <div
        style={{
          background: C.cream,
          border: `3px solid ${C.ink}`,
          borderRadius: 14,
          boxShadow: `5px 5px 0 ${C.ink}`,
          padding: "10px 28px 11px",
          textAlign: "center",
        }}
      >
        {cue.lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: F_BODY,
              fontWeight: 800,
              fontSize: 29,
              lineHeight: 1.2,
              letterSpacing: "0.015em",
              color: C.ink,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Mascots                                                             */
/* ------------------------------------------------------------------ */
export const GremlinMascot: React.FC<{
  width?: number;
  label?: string;
  style?: React.CSSProperties;
}> = ({ width = 300, label = "80,535 TOKENS", style }) => {
  const height = width * 1.04;
  return (
    <svg width={width} height={height} viewBox="0 0 300 312" style={{ display: "block", overflow: "visible", ...style }}>
      <g stroke={C.ink} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
        {/* feet */}
        <ellipse cx="102" cy="270" rx="34" ry="17" fill="#5B37E8" />
        <ellipse cx="200" cy="270" rx="34" ry="17" fill="#5B37E8" />
        {/* arms */}
        <path d="M64 192 Q26 188 24 222 Q24 244 46 246 Q66 246 70 222 Z" fill="#724EFF" />
        <path d="M236 192 Q274 188 276 222 Q276 244 254 246 Q234 246 230 222 Z" fill="#724EFF" />
        {/* ears / horns */}
        <path d="M92 82 Q76 28 118 40 Q132 44 136 66 Z" fill={C.pink} />
        <path d="M208 82 Q224 28 182 40 Q168 44 164 66 Z" fill={C.pink} />
        {/* body blob */}
        <path d="M150 42 C206 42 244 88 246 152 C248 214 212 260 150 260 C88 260 52 214 54 152 C56 88 94 42 150 42 Z" fill="#724EFF" />
        {/* belly highlight */}
        <path d="M150 232 C112 232 88 208 84 178" fill="none" stroke="#4B2BD0" strokeWidth="8" opacity="0.55" />
        {/* eyes */}
        <circle cx="118" cy="132" r="31" fill={C.cream} />
        <circle cx="182" cy="132" r="31" fill={C.cream} />
        <circle cx="127" cy="128" r="14" fill={C.ink} stroke="none" />
        <circle cx="176" cy="128" r="14" fill={C.ink} stroke="none" />
        <circle cx="132" cy="122" r="5" fill={C.cream} stroke="none" />
        <circle cx="181" cy="122" r="5" fill={C.cream} stroke="none" />
        {/* eyebrows */}
        <path d="M96 94 Q118 84 140 95" fill="none" strokeWidth="7" />
        <path d="M160 95 Q182 84 204 94" fill="none" strokeWidth="7" />
        {/* mouth */}
        <path d="M108 180 Q150 234 192 180 Q176 198 150 198 Q124 198 108 180 Z" fill={C.ink} />
        <path d="M126 202 Q150 220 174 202 Q164 226 150 226 Q136 226 126 202 Z" fill={C.pink} strokeWidth="4" />
        {/* little teeth */}
        <path d="M134 198 L142 210 L150 198 L158 210 L166 198 Z" fill={C.cream} strokeWidth="4" />
      </g>
      {/* sparkle stars */}
      <g transform="translate(10 126) rotate(-14)">
        <path d="M22 0C24 13 31 20 44 22C31 24 24 31 22 44C20 31 13 24 0 22C13 20 20 13 22 0Z" fill={C.yellow} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      </g>
      <g transform="translate(258 156) rotate(12)">
        <path d="M16 0C18 10 23 15 33 16C23 18 18 23 16 33C14 23 9 18 0 16C9 15 14 10 16 0Z" fill={C.yellow} stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
      {/* sign */}
      <g transform="rotate(-4 150 276)">
        <rect x="34" y="248" width="232" height="54" rx="12" fill={C.yellow} stroke={C.ink} strokeWidth="6" />
        <text
          x="150"
          y="284"
          textAnchor="middle"
          fontFamily={F_DISPLAY}
          fontSize="27"
          fill={C.ink}
          letterSpacing="0.4"
        >
          {label}
        </text>
      </g>
    </svg>
  );
};

export const LoopArrow: React.FC<{ size?: number; color?: string }> = ({ size = 120, color = C.ink }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
    <path d="M96 60 A36 36 0 1 1 82 32" stroke={color} strokeWidth="11" strokeLinecap="round" />
    <path d="M66 18 L88 33 L70 52" stroke={color} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Helper: count-up                                                    */
/* ------------------------------------------------------------------ */
export const CountUp: React.FC<{
  from?: number;
  to: number;
  start: number;
  dur: number;
  format?: (n: number) => string;
  style?: React.CSSProperties;
}> = ({ from = 0, to, start, dur, format, style }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [start, start + dur], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return <span style={style}>{(format ?? ((n: number) => Math.round(n).toLocaleString("en-US")))(v)}</span>;
};

export const useFrameProgress = (duration: number) => {
  const frame = useCurrentFrame();
  return frame / Math.max(1, duration);
};
