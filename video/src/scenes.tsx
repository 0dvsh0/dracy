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
import {
  Arrow,
  BrowserWindow,
  Check,
  clamp01,
  CountUp,
  DotGrid,
  GremlinMascot,
  PaperBg,
  Pose,
  Sparkle,
  sp,
  StarBurst,
  SubtitleTrack,
  Tag,
  TopNav,
} from "./ui";
import { EvidenceChip, FixCard, MiniPill, MonoNote, SceneHeading } from "./parts";

const NoteCard: React.FC<{
  bg?: string;
  rotate?: number;
  shadow?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ bg = C.cream, rotate = 0, shadow = 6, style, children }) => (
  <div
    style={{
      position: "absolute",
      background: bg,
      border: `3px solid ${C.ink}`,
      borderRadius: 14,
      boxShadow: `${shadow}px ${shadow}px 0 ${C.ink}`,
      transform: `rotate(${rotate}deg)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/* ================================================================== */
/* SCENE 1 — HOOK                                                      */
/* ================================================================== */
const REAL_CALLS = [965, 1000, 1900, 3300, 3900, 1900, 4900, 2500, 5000, 9700, 3700, 17000, 4900, 12000, 6400];
const MAX_CALL = 17000;

export const HookScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const winIn = sp(frame, fps, 4, { damping: 16, stiffness: 110 });
  const line1 = sp(frame, fps, 2, { damping: 16, stiffness: 150 });
  const line2 = sp(frame, fps, 8, { damping: 16, stiffness: 150 });
  const pinkLine = sp(frame, fps, 14, { damping: 14, stiffness: 150 });
  const line4 = sp(frame, fps, 22, { damping: 16, stiffness: 150 });
  const line5 = sp(frame, fps, 28, { damping: 16, stiffness: 150 });
  const burst = sp(frame, fps, 110, { damping: 10, stiffness: 170 });
  const note = sp(frame, fps, 62, { damping: 14, stiffness: 150 });
  const mascot = sp(frame, fps, 38, { damping: 13, stiffness: 130 });
  const bob = Math.sin((frame + 10) / 17) * 5;
  const chip = sp(frame, fps, 50, { damping: 15, stiffness: 150 });
  const cta = sp(frame, fps, 58, { damping: 15, stiffness: 150 });
  const head = (s: number, txt: string, color = C.ink, extra?: React.CSSProperties) => (
    <div
      style={{
        fontFamily: F_DISPLAY,
        fontSize: 126,
        lineHeight: 0.86,
        color,
        opacity: Math.min(1, s * 1.6),
        transform: `translateY(${(1 - s) * 40}px)`,
        ...extra,
      }}
    >
      {txt}
    </div>
  );
  return (
    <PaperBg>
      <DotGrid style={{ left: 1690, top: 96, width: 170, height: 128 }} color={C.purple} />
      <DotGrid style={{ left: 58, top: 892, width: 160, height: 40, opacity: 0.28 }} step={16} dot={2} />
      <TopNav step={1} />
      {/* ---------------- left ---------------- */}
      <div style={{ position: "absolute", left: 76, top: 138 }}>
        <Tag bg={C.lime} size={17.5}>SENTRY AGENT TRACING CHALLENGE · 27 BUG-FIX TASKS</Tag>
      </div>
      <div style={{ position: "absolute", left: 76, top: 204 }}>
        {head(line1, "ZERO")}
        {head(line2, "ERRORS.")}
        <div
          style={{
            display: "inline-block",
            background: C.pink,
            border: `3px solid ${C.ink}`,
            boxShadow: `8px 8px 0 ${C.ink}`,
            padding: "8px 22px 14px 20px",
            margin: "9px 0 11px 0",
            transform: `rotate(-1.6deg) translateY(${(1 - pinkLine) * 30}px) scale(${0.92 + 0.08 * pinkLine})`,
            transformOrigin: "left center",
            opacity: Math.min(1, pinkLine * 1.5),
          }}
        >
          <span style={{ fontFamily: F_DISPLAY, fontSize: 101, lineHeight: 0.9, color: C.ink, whiteSpace: "nowrap", display: "block" }}>
            80,535 TOKENS
          </span>
        </div>
        {head(line4, "SILENTLY")}
        {head(line5, "WASTED.")}
      </div>
      {/* CTA row */}
      <div style={{ position: "absolute", left: 76, top: 790, display: "flex", alignItems: "center", gap: 14, opacity: Math.min(1, cta), transform: `translateY(${(1 - cta) * 18}px)` }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: C.ink,
            color: C.cream,
            borderRadius: 999,
            padding: "13px 24px 13px 28px",
            fontFamily: F_BODY,
            fontWeight: 800,
            fontSize: 17,
            letterSpacing: "0.07em",
          }}
        >
          SEE THE SMOKING GUN
          <Arrow size={26} color={C.lime} stroke={4.5} />
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            background: C.yellow,
            border: `2.5px solid ${C.ink}`,
            boxShadow: `4px 4px 0 ${C.ink}`,
            borderRadius: 999,
            padding: "11px 18px",
            fontFamily: F_BODY,
            fontWeight: 800,
            fontSize: 14.5,
            letterSpacing: "0.06em",
            whiteSpace: "nowrap",
          }}
        >
          <Sparkle size={20} color={C.pink} stroke={3} />
          26% OF THE RUN'S TOKENS · ONE TASK
        </div>
      </div>
      {/* ---------------- right: product UI card ---------------- */}
      <div style={{ position: "absolute", left: 1082, top: 202, width: 706, height: 612, transform: `translateX(${(1 - winIn) * 90}px) scale(${0.94 + 0.06 * winIn})`, opacity: Math.min(1, winIn * 1.5), zIndex: 10 }}>
        <BrowserWindow
          left={0}
          top={0}
          width={706}
          bodyH={566}
          url="dport.sentry.io · 012_retry_delay"
          badge="V1-BASELINE"
          backing={C.purple}
          backingRotate={2.4}
          rotate={-1.4}
          shadow={C.ink}
        >
          <div style={{ position: "absolute", inset: 0, background: C.dark, padding: "22px 24px 20px", display: "flex", flexDirection: "column", color: C.lightText }}>
            <div style={{ display: "flex", gap: 8 }}>
              <MiniPill bg={C.dark} color={C.lightText} size={12.5} style={{ borderColor: "#5A4B8C", padding: "6px 11px" }}>V1-BASELINE</MiniPill>
              <MiniPill bg={C.pink} color={C.ink} size={12.5} style={{ padding: "6px 11px" }}>012_RETRY_DELAY</MiniPill>
              <MiniPill bg={C.yellow} color={C.ink} size={12.5} style={{ padding: "6px 11px" }}>HIT 15-TURN CAP</MiniPill>
            </div>
            <div style={{ fontFamily: F_DISPLAY, fontSize: 41, lineHeight: 1, marginTop: 14, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
              THE TASK THAT <span style={{ color: C.pink }}>NEVER QUIT.</span>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              {[
                { l: "LLM CALLS", v: "15", c: C.lightText },
                { l: "TOTAL TOKENS", v: <CountUp from={0} to={80535} start={10} dur={30} />, c: C.pink },
                { l: "LATENCY", v: "229.7s", c: C.lightText },
              ].map((t) => (
                <div key={t.l} style={{ flex: 1, background: "#211B36", border: "1.5px solid #372F52", borderRadius: 12, padding: "10px 13px 12px" }}>
                  <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 10.5, letterSpacing: "0.09em", color: "#A99ECB" }}>{t.l}</div>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 34, lineHeight: 1, marginTop: 8, color: t.c }}>{t.v}</div>
                </div>
              ))}
            </div>
            {/* chart card */}
            <div style={{ marginTop: 12, flex: 1, background: "#141021", border: "1.5px solid #372F52", borderRadius: 12, padding: "11px 14px 10px", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 11, letterSpacing: "0.08em", color: "#A99ECB" }}>TOKENS PER LLM CALL</span>
                <span style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 11, letterSpacing: "0.03em", color: C.yellow }}>CALL 1: 965 · PEAK: 17K</span>
              </div>
              <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 6, marginTop: 10, borderBottom: "1.5px solid #372F52", paddingBottom: 1 }}>
                {REAL_CALLS.map((v, i) => {
                  const bs = sp(frame, fps, 18 + i * 2.2, { damping: 14, stiffness: 120 });
                  const h = 8 + (v / MAX_CALL) * 112;
                  const peak = i === 11;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: `${Math.min(1, bs) * (h / 148) * 100}%`,
                        background: peak ? C.pink : i === 0 ? C.lime : C.purple,
                        borderRadius: "4px 4px 0 0",
                        border: "1.5px solid #0F0B1A",
                        borderBottom: "none",
                        boxShadow: peak ? `0 0 0 2px ${C.yellow}` : undefined,
                      }}
                    />
                  );
                })}
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 20, marginTop: 7 }}>
                <span style={{ fontFamily: F_MONO, fontWeight: 600, fontSize: 11, color: "#A99ECB" }}>0 tool errors</span>
                <span style={{ fontFamily: F_MONO, fontWeight: 600, fontSize: 11, color: "#A99ECB" }}>verifier: PASS</span>
                <span style={{ fontFamily: F_MONO, fontWeight: 600, fontSize: 11, color: C.pink }}>finished: false</span>
              </div>
            </div>
          </div>
        </BrowserWindow>
      </div>
      {/* silent failure sticker */}
      <div
        style={{
          position: "absolute",
          left: 1002,
          top: 160,
          zIndex: 24,
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: C.cream,
          border: `2.5px solid ${C.ink}`,
          borderRadius: 999,
          boxShadow: `4px 4px 0 ${C.ink}`,
          padding: "8px 12px 8px 18px",
          transform: `rotate(-5deg) scale(${0.8 + 0.2 * chip})`,
          opacity: Math.min(1, chip * 1.5),
        }}
      >
        <span style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 13.5, letterSpacing: "0.07em" }}>SILENT FAILURE MODE</span>
        <span style={{ width: 42, height: 23, borderRadius: 999, background: C.ink, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: 3, boxSizing: "border-box" }}>
          <i style={{ width: 17, height: 17, borderRadius: 999, background: C.lime, display: "block" }} />
        </span>
      </div>
      {/* starburst */}
      <div style={{ position: "absolute", left: 1618, top: 102, zIndex: 34, transform: `scale(${burst}) rotate(${7 + (1 - burst) * 18}deg)`, transformOrigin: "center" }}>
        <StarBurst size={214} fill={C.yellow} rotate={8} points={14}>
          <div style={{ fontFamily: F_DISPLAY, fontSize: 43, color: C.ink, whiteSpace: "nowrap" }}>−86.1%</div>
          <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 11.5, letterSpacing: "0.07em", marginTop: 5, color: C.ink }}>TOKENS ON 012</div>
        </StarBurst>
      </div>
      {/* note sticker */}
      <NoteCard
        bg={C.cream}
        rotate={3}
        shadow={6}
        style={{
          left: 1512,
          top: 800,
          width: 316,
          padding: "12px 16px 12px",
          zIndex: 33,
          opacity: Math.min(1, note * 1.5),
          transform: `rotate(3deg) translateY(${(1 - note) * 24}px)`,
        }}
      >
        <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 13, letterSpacing: "0.05em", color: C.ink }}>SAME MODEL. SAME 27 TASKS.</div>
        <div style={{ fontFamily: F_DISPLAY, fontSize: 25, lineHeight: 1.05, color: C.purple, marginTop: 4 }}>DIFFERENT TRACES.</div>
      </NoteCard>
      {/* mascot */}
      <div style={{ position: "absolute", left: 892, top: 624 + bob, zIndex: 36, transform: `scale(${0.5 + 0.5 * mascot})`, transformOrigin: "center bottom", opacity: Math.min(1, mascot * 2) }}>
        <GremlinMascot width={236} />
      </div>
      <SubtitleTrack scene="hook" frame={frame} />
    </PaperBg>
  );
};

/* ================================================================== */
/* SCENE 2 — SMOKING GUN                                               */
/* ================================================================== */
export const SmokingGunScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = frame / duration;
  const poses: Pose[] = [
    { at: 0, scale: 1.05, ox: 50, oy: 46 },
    { at: 0.1, scale: 1.0, ox: 50, oy: 46 },
    { at: 0.2, scale: 2.25, ox: 99.4, oy: 3.5 },
    { at: 0.32, scale: 2.3, ox: 99.5, oy: 3.8 },
    { at: 0.44, scale: 2.15, ox: 5, oy: 93.5 },
    { at: 0.72, scale: 2.18, ox: 5.4, oy: 93.2 },
    { at: 0.95, scale: 2.22, ox: 4.2, oy: 92.6 },
    { at: 1, scale: 2.22, ox: 4.0, oy: 92.4 },
  ];
  const cA = Math.min(sp(frame, fps, 34, { damping: 14, stiffness: 140 }), 1) * interpolate(frame, [84, 94], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cB = Math.min(sp(frame, fps, 96, { damping: 13, stiffness: 150 }), 1) * interpolate(frame, [96, 102], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.linear) });
  const cC = sp(frame, fps, 182, { damping: 13, stiffness: 150 });
  return (
    <PaperBg>
      <TopNav step={2} active="smoking-gun" />
      <SceneHeading
        tag="02 · THE SMOKING GUN"
        tagBg={C.pink}
        title="TASK 012 NEVER KNEW WHEN TO STOP."
        right={
          <MonoNote style={{ textAlign: "right" }}>
            SENTRY CONVERSATIONS · V1-BASELINE
            <br />
            27-TASK FULL RUN · DEC 13, 2026
          </MonoNote>
        }
      />
      <BrowserWindow
        left={225}
        top={184}
        width={1470}
        bodyH={688}
        url="dport.sentry.io · Conversations · v1-baseline-012_retry_delay-cd22aa4a"
        badge="V1 · 012"
        img="conv-v1.jpg"
        poses={poses}
        progress={p}
        backing={C.purple}
        backingRotate={1.3}
        rotate={-0.5}
        shadow={C.ink}
      >
        {/* callout A: header evidence */}
        <div
          style={{
            position: "absolute",
            left: 26,
            top: 22,
            width: 548,
            background: C.cream,
            border: `3px solid ${C.ink}`,
            borderRadius: 14,
            boxShadow: `6px 6px 0 ${C.ink}`,
            padding: "14px 18px 15px",
            transform: `rotate(-1.3deg) scale(${0.8 + 0.2 * cA})`,
            transformOrigin: "left top",
            opacity: cA,
            zIndex: 5,
          }}
        >
          <MiniPill bg={C.pink} size={13} style={{ marginBottom: 8 }}>
            WHAT SENTRY RECORDED
          </MiniPill>
          <div style={{ fontFamily: F_DISPLAY, fontSize: 38, lineHeight: 0.95, color: C.ink, whiteSpace: "nowrap" }}>
            15 LLM CALLS · 80K TOKENS
          </div>
          <div style={{ fontFamily: F_BODY, fontWeight: 700, fontSize: 18, color: "#34322F", marginTop: 8 }}>
            Errors: 0 · Cost: $0.0165 · Traces: 1 — it looked healthy.
          </div>
        </div>
        {/* callout B: kept hardening */}
        <div
          style={{
            position: "absolute",
            left: 24,
            top: 22,
            width: 664,
            background: C.cream,
            border: `3px solid ${C.ink}`,
            borderRadius: 14,
            boxShadow: `6px 6px 0 ${C.ink}`,
            padding: "14px 18px 15px",
            transform: `rotate(-1.1deg) scale(${0.8 + 0.2 * cB})`,
            transformOrigin: "left top",
            opacity: cB,
            zIndex: 6,
          }}
        >
          <MiniPill bg={C.pink} size={13} style={{ marginBottom: 8 }}>
            TURN 6: SMOKE TESTS PASS
          </MiniPill>
          <div style={{ fontFamily: F_DISPLAY, fontSize: 36, lineHeight: 0.95, color: C.ink, whiteSpace: "nowrap" }}>
            THEN 9 MORE TURNS OF HARDENING.
          </div>
          <div style={{ fontFamily: F_BODY, fontWeight: 700, fontSize: 18.5, color: "#34322F", marginTop: 8 }}>
            Hit the 15-turn cap, <span style={{ color: "#C4168B" }}>finished: false</span> — verifier passed anyway.
          </div>
        </div>
      </BrowserWindow>
      {/* callout C: receipt sticker */}
      <NoteCard
        bg={C.yellow}
        rotate={2}
        shadow={8}
        style={{
          left: 1272,
          top: 748,
          width: 590,
          padding: "16px 22px 16px",
          zIndex: 40,
          opacity: Math.min(1, cC * 1.5),
          transform: `rotate(2deg) translateY(${(1 - cC) * 28}px) scale(${0.88 + 0.12 * cC})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Sparkle size={44} color={C.pink} stroke={3.2} />
          <div>
            <div style={{ fontFamily: F_DISPLAY, fontSize: 44, lineHeight: 0.95, color: C.ink, whiteSpace: "nowrap" }}>80,535 TOKENS</div>
            <div style={{ fontFamily: F_BODY, fontWeight: 700, fontSize: 17.5, color: "#2B2926", marginTop: 5 }}>
              229.7s wall-clock · 15 turns · 26% of the run's tokens
            </div>
          </div>
        </div>
      </NoteCard>
      <SubtitleTrack scene="smoking-gun" frame={frame} />
    </PaperBg>
  );
};

/* ================================================================== */
/* SCENE 3 — TOOLS TRAP                                                */
/* ================================================================== */
export const ToolsTrapScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = frame / duration;
  const poses: Pose[] = [
    { at: 0, scale: 1.04, ox: 50, oy: 48 },
    { at: 0.12, scale: 1.0, ox: 50, oy: 50 },
    { at: 0.22, scale: 2.05, ox: 74.5, oy: 27 },
    { at: 0.5, scale: 2.08, ox: 74.5, oy: 27.5 },
    { at: 0.62, scale: 2.3, ox: 42, oy: 100 },
    { at: 1, scale: 2.32, ox: 42, oy: 100 },
  ];
  const aIn = sp(frame, fps, 46, { damping: 13, stiffness: 150 });
  const aOut = interpolate(frame, [122, 134], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bIn = sp(frame, fps, 152, { damping: 13, stiffness: 150 });
  return (
    <PaperBg>
      <TopNav step={3} active="tools-trap" />
      <SceneHeading
        tag="03 · THE TOOLS TRAP"
        tagBg={C.lime}
        title="THE DASHBOARD SEES NOTHING."
        right={
          <MonoNote style={{ textAlign: "right" }}>
            AI AGENTS TOOL DETAILS · PROJECT-WIDE
            <br />
            ALL CAPTURED RUNS IN dport/dracy-agent
          </MonoNote>
        }
      />
      <BrowserWindow
        left={190}
        top={180}
        width={1540}
        bodyH={700}
        url="dport.sentry.io · Dashboards · AI Agents · Tool Details"
        badge="ALL RUNS"
        img="tools-panel.jpg"
        poses={poses}
        progress={p}
        shadow={C.ink}
      >
        {/* callout A: zero tool errors */}
        <div
          style={{
            position: "absolute",
            left: 884,
            top: 62,
            width: 588,
            background: C.yellow,
            border: `3px solid ${C.ink}`,
            borderRadius: 14,
            boxShadow: `7px 7px 0 ${C.ink}`,
            padding: "14px 20px 15px",
            transform: `rotate(2deg) scale(${0.78 + 0.22 * aIn})`,
            transformOrigin: "center",
            opacity: Math.min(1, aIn * 1.5) * aOut,
            zIndex: 6,
          }}
        >
          <div style={{ fontFamily: F_DISPLAY, fontSize: 46, lineHeight: 0.95, color: C.ink, whiteSpace: "nowrap" }}>ZERO TOOL ERRORS</div>
          <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 19, color: C.ink, marginTop: 7 }}>
            Tool Errors widget: "no data to plot."
          </div>
          <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 13, letterSpacing: "0.05em", color: "#4A3F04", marginTop: 6 }}>
            PROJECT-WIDE: 454 CALLS · 0 ERRORS
          </div>
        </div>
        {/* callout B: every row zero */}
        <div
          style={{
            position: "absolute",
            left: 30,
            top: 352,
            width: 438,
            background: C.cream,
            border: `3px solid ${C.ink}`,
            borderRadius: 16,
            boxShadow: `8px 8px 0 ${C.pink}`,
            padding: "16px 20px 18px",
            transform: `rotate(-1.4deg) scale(${0.78 + 0.22 * bIn})`,
            transformOrigin: "left center",
            opacity: Math.min(1, bIn * 1.5),
            zIndex: 6,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontFamily: F_DISPLAY, fontSize: 104, lineHeight: 0.8, color: C.pink, WebkitTextStroke: `2px ${C.ink}` }}>0</div>
            <div>
              <div style={{ fontFamily: F_DISPLAY, fontSize: 31, lineHeight: 0.92 }}>TOOL ERRORS</div>
              <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 17, color: C.purple, marginTop: 4 }}>EVERY ROW. EVERY TOOL.</div>
            </div>
          </div>
          <div style={{ borderTop: "2px dashed #19191966", marginTop: 12, paddingTop: 10, fontFamily: F_MONO, fontWeight: 700, fontSize: 13.5, lineHeight: 1.55, color: "#34322F" }}>
            read_file 181 · apply_edit 109
            <br />
            run_pytest 85 · list_files 79
          </div>
        </div>
      </BrowserWindow>
      <SubtitleTrack scene="tools-trap" frame={frame} />
    </PaperBg>
  );
};

/* ================================================================== */
/* SCENE 4 — TOKEN STAIRCASE                                           */
/* ================================================================== */
export const StaircaseScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const SW = 122;
  const topProgress = clamp01(frame / SW);
  const topPoses: Pose[] = [
    { at: 0, scale: 1.0, ox: 50, oy: 45 },
    { at: 0.08, scale: 1.03, ox: 52, oy: 44 },
    { at: 0.2, scale: 2.15, ox: 70, oy: 36 },
    { at: 1, scale: 2.2, ox: 70, oy: 42 },
  ];
  const bottomProgress = clamp01((frame - 112) / 160);
  const bottomPoses: Pose[] = [
    { at: 0, scale: 1.8, ox: 66, oy: 56 },
    { at: 0.25, scale: 2.35, ox: 65, oy: 67 },
    { at: 0.6, scale: 2.4, ox: 64.5, oy: 72 },
    { at: 1, scale: 2.42, ox: 64, oy: 74 },
  ];
  const topOp = interpolate(frame, [118, 132], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const botOp = interpolate(frame, [116, 130], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cardIn = sp(frame, fps, 4, { damping: 15, stiffness: 120 });
  const peakPop = sp(frame, fps, 182, { damping: 10, stiffness: 170 });
  const tagPop = sp(frame, fps, 215, { damping: 12, stiffness: 170 });
  return (
    <PaperBg>
      <TopNav step={4} active="staircase" />
      <SceneHeading
        tag="04 · WHY IT HAPPENED"
        tagBg={C.pink}
        title="EVERY TURN RE-SENDS EVERYTHING."
        right={
          <MonoNote style={{ textAlign: "right" }}>
            SENTRY AI SPANS · gen_ai.chat
            <br />
            ONE CONVERSATION · 15 CALLS
          </MonoNote>
        }
      />
      {/* top screenshot */}
      <div style={{ opacity: topOp }}>
        <BrowserWindow
          left={50}
          top={190}
          width={1210}
          bodyH={566}
          url="dport.sentry.io · Timeline · v1-baseline · 012_retry_delay"
          badge="TURNS 1-9"
          img="timeline-top.jpg"
          poses={topPoses}
          progress={topProgress}
          backing={C.purple}
          backingRotate={1.2}
          rotate={-0.4}
          shadow={C.ink}
          zIndex={11}
        />
      </div>
      {frame >= 112 && (
        <div style={{ opacity: botOp }}>
          <BrowserWindow
            left={50}
            top={190}
            width={1210}
            bodyH={566}
            url="dport.sentry.io · Timeline · v1-baseline · 012_retry_delay"
            badge="TURNS 8-15"
            img="timeline-bottom.jpg"
            poses={bottomPoses}
            progress={bottomProgress}
            backing={C.purple}
            backingRotate={1.2}
            rotate={-0.4}
            shadow={C.ink}
            zIndex={12}
          />
        </div>
      )}
      {/* chart card */}
      <div
        style={{
          position: "absolute",
          left: 1290,
          top: 190,
          width: 580,
          height: 612,
          background: C.cream,
          border: `3px solid ${C.ink}`,
          borderRadius: 18,
          boxShadow: `10px 10px 0 ${C.ink}`,
          padding: "22px 24px 20px",
          boxSizing: "border-box",
          transform: `rotate(${1.2 + (1 - cardIn) * 4}deg) translateY(${(1 - cardIn) * 44}px) scale(${0.9 + 0.1 * cardIn})`,
          opacity: Math.min(1, cardIn * 1.5),
          zIndex: 20,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <MiniPill bg={C.pink} size={13}>
            TOKENS PER LLM CALL
          </MiniPill>
          <MonoNote style={{ fontSize: 13 }}>v1-baseline · 012</MonoNote>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
          <span style={{ fontFamily: F_DISPLAY, fontSize: 50, lineHeight: 0.95, color: C.ink }}>965</span>
          <Arrow size={42} color={C.purple} stroke={5.5} />
          <span style={{ fontFamily: F_DISPLAY, fontSize: 50, lineHeight: 0.95, color: C.ink, background: C.yellow, padding: "2px 12px 4px", border: `2.5px solid ${C.ink}`, borderRadius: 9 }}>
            17K
          </span>
        </div>
        <div style={{ fontFamily: F_BODY, fontWeight: 600, fontSize: 15.5, color: C.softInk, marginTop: 8 }}>
          per-call tokens, call 1 vs call 12 · as displayed in Sentry
        </div>
        {/* bar chart */}
        <div style={{ marginTop: 12, height: 248, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 216 }}>
            {REAL_CALLS.map((v, i) => {
              const bs = sp(frame, fps, 44 + i * 2.4, { damping: 15, stiffness: 125 });
              const h = 8 + (v / MAX_CALL) * 178;
              const peak = i === 11;
              const pop = peak ? peakPop : 1;
              return (
                <div key={i} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", position: "relative" }}>
                  {peak && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: h * Math.min(1, bs) + 8,
                        left: "50%",
                        transform: `translateX(-50%) scale(${0.6 + 0.4 * peakPop})`,
                        opacity: Math.min(1, bs * 2),
                        background: C.ink,
                        color: C.yellow,
                        fontFamily: F_MONO,
                        fontWeight: 700,
                        fontSize: 13,
                        borderRadius: 6,
                        padding: "2px 5px",
                        whiteSpace: "nowrap",
                        zIndex: 3,
                      }}
                    >
                      17K
                    </div>
                  )}
                  <div
                    style={{
                      width: "100%",
                      height: h * Math.min(1, bs) * (peak ? 0.96 + 0.06 * pop : 1),
                      background: peak ? C.pink : i === 0 ? C.purple : C.purpleSoft,
                      border: `2px solid ${C.ink}`,
                      borderBottom: "none",
                      borderRadius: "5px 5px 0 0",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div style={{ borderTop: `2.5px solid ${C.ink}`, marginTop: 0, display: "flex", justifyContent: "space-between", paddingTop: 6 }}>
            <span style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12, color: C.softInk }}>CALL 1 · 965</span>
            <span style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12, color: C.softInk }}>CALL 12 · 17K (PEAK)</span>
            <span style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12, color: C.softInk }}>CALL 15 · 6.4K</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <MiniPill bg={C.purpleSoft} size={13}>≈17.6x JUMP</MiniPill>
          <MiniPill bg={C.pinkSoft} size={13}>RAW HISTORY = FULL DUMPS</MiniPill>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ position: "relative", height: 62, marginTop: 6 }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", opacity: 1 - Math.min(1, tagPop) }}>
            <div style={{ fontFamily: F_BODY, fontWeight: 600, fontSize: 14.5, lineHeight: 1.32, color: C.softInk }}>
              Task text + every diff + raw pytest dumps ride along on every call.
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 2,
              background: C.yellow,
              border: `3px solid ${C.ink}`,
              borderRadius: 10,
              boxShadow: `4px 4px 0 ${C.ink}`,
              padding: "9px 10px 10px",
              textAlign: "center",
              transform: `rotate(-1.2deg) scale(${0.7 + 0.3 * tagPop})`,
              opacity: Math.min(1, tagPop * 1.6),
            }}
          >
            <span style={{ fontFamily: F_DISPLAY, fontSize: 27, lineHeight: 1, color: C.ink, whiteSpace: "nowrap" }}>HISTORY POLICY. NOT VERBOSITY.</span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 54, top: 826, zIndex: 30 }}>
        <MonoNote>WHERE THE TOKENS WENT · 15 REAL gen_ai.chat SPANS · VALUES AS SHOWN IN SENTRY</MonoNote>
      </div>
      <div style={{ position: "absolute", right: 64, top: 826, zIndex: 30 }}>
        <MonoNote>CONVERSATION ID · v1-baseline-012_retry_delay-cd22aa4a</MonoNote>
      </div>
      <SubtitleTrack scene="staircase" frame={frame} />
    </PaperBg>
  );
};

/* ================================================================== */
/* SCENE 5 — FOUR FIXES                                                */
/* ================================================================== */
export const FixesScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  void duration;
  const burst = sp(frame, fps, 16, { damping: 11, stiffness: 160 });
  return (
    <PaperBg>
      <DotGrid style={{ left: 60, top: 86, width: 120, height: 110, opacity: 0.3 }} step={16} dot={2} />
      <DotGrid style={{ left: 1740, top: 868, width: 120, height: 50, opacity: 0.3 }} step={16} dot={2} />
      <TopNav step={5} active="fixes" />
      <div style={{ position: "absolute", left: 64, top: 82 }}>
        <Tag bg={C.lime} size={16} style={{ marginBottom: 12 }}>
          05 · THE FIX · V2-FIXED
        </Tag>
        <div style={{ fontFamily: F_DISPLAY, fontSize: 58, lineHeight: 0.94, color: C.ink }}>
          CATCH IT.{" "}
          <span style={{ background: C.pink, padding: "0 14px 3px", border: `3px solid ${C.ink}`, boxShadow: `5px 5px 0 ${C.ink}`, display: "inline-block", transform: "rotate(-1.2deg)" }}>FIX IT.</span>
        </div>
      </div>
      <div style={{ position: "absolute", right: 288, top: 106, width: 480, textAlign: "right" }}>
        <div style={{ fontFamily: F_BODY, fontWeight: 700, fontSize: 16.5, lineHeight: 1.32, color: C.ink }}>
          Four changes in the loop — each one traced to a specific span in v1. Nothing else moved.
        </div>
      </div>
      <div style={{ position: "absolute", left: 1676, top: 66, zIndex: 30, transform: `scale(${burst}) rotate(${6 + (1 - burst) * 16}deg)` }}>
        <StarBurst size={152} fill={C.yellow} rotate={6} points={13}>
          <div style={{ fontFamily: F_DISPLAY, fontSize: 27, color: C.ink, lineHeight: 0.9 }}>27/27</div>
          <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 10.5, letterSpacing: "0.06em", marginTop: 4 }}>STILL PASSES</div>
        </StarBurst>
      </div>
      <FixCard
        idx={0}
        n="01"
        title="FINISH-ON-PASS HINT"
        desc="The moment pytest passes, the harness injects one hint: finish now — do not refactor or harden further."
        chip={<EvidenceChip bg={C.yellowSoft}>012: 15 TO 6 TURNS · FINISHED</EvidenceChip>}
        accent={C.yellow}
        icon="flag"
        rotate={-1.0}
        delay={64}
      />
      <FixCard
        idx={1}
        n="02"
        title="NO-PROGRESS CIRCUIT BREAKER"
        desc="Repeating the same read, list, or test call with no successful edit in between gets blocked — and three errors force a new strategy."
        chip={<EvidenceChip bg={C.limeSoft}>RETRY_BLOCKED · 3-STRIKE GUARD</EvidenceChip>}
        accent={C.lime}
        icon="circuit"
        rotate={0.9}
        delay={102}
      />
      <FixCard
        idx={2}
        n="03"
        title="DETERMINISTIC OUTPUT PRUNING"
        desc="Tool results are capped head + tail with an omitted-character count; older tool messages compact past a fixed history budget."
        chip={<EvidenceChip bg={C.pinkSoft}>SAME OUTPUT = SAME PRUNED HISTORY</EvidenceChip>}
        accent={C.pink}
        icon="prune"
        rotate={0.8}
        delay={146}
      />
      <FixCard
        idx={3}
        n="04"
        title="EXPLICIT ERROR SPAN STATUS"
        desc="Failures return a structured taxonomy and mark the span as error. Failing tests signal TESTS_FAILED instead of silent OK."
        chip={<EvidenceChip bg={C.purpleSoft}>7 ERROR TYPES · TESTS_FAILED ≠ OK</EvidenceChip>}
        accent={C.purple}
        icon="alert"
        rotate={-1.0}
        delay={190}
      />
      <SubtitleTrack scene="fixes" frame={frame} />
    </PaperBg>
  );
};

/* ================================================================== */
/* SCENE 6 — V2 PROOF                                                  */
/* ================================================================== */
export const V2ProofScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  void duration;
  const beat2Start = 104;
  const beat1 = frame < 112;
  const in2 = sp(frame, fps, beat2Start, { damping: 17, stiffness: 120 });
  const out1 = interpolate(frame, [96, 108], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p1 = clamp01(frame / 108);
  const poses1: Pose[] = [
    { at: 0, scale: 1.05, ox: 50, oy: 46 },
    { at: 0.1, scale: 1.0, ox: 50, oy: 46 },
    { at: 0.26, scale: 1.0, ox: 50, oy: 46 },
    { at: 0.38, scale: 2.25, ox: 99.4, oy: 3.5 },
    { at: 0.48, scale: 2.3, ox: 99.5, oy: 3.8 },
    { at: 0.78, scale: 2.05, ox: 97.6, oy: 95.9 },
    { at: 1, scale: 2.06, ox: 97.6, oy: 95.9 },
  ];
  const c1 = Math.min(sp(frame, fps, 32, { damping: 14, stiffness: 150 }), 1) * interpolate(frame, [56, 64], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const c2 = Math.min(sp(frame, fps, 66, { damping: 13, stiffness: 150 }), 1);
  // beat 2 timings
  const tokenStart = 108;
  const latencyStart = 224;
  const deltaToken = sp(frame, fps, 190, { damping: 11, stiffness: 170 });
  const deltaLatency = sp(frame, fps, 266, { damping: 11, stiffness: 170 });
  const finPop = sp(frame, fps, 288, { damping: 11, stiffness: 160 });
  const rowIn = (i: number) => sp(frame, fps, beat2Start + 2 + i * 5, { damping: 15, stiffness: 130 });
  const boardIn = sp(frame, fps, beat2Start, { damping: 16, stiffness: 120 });
  const cardAIn = sp(frame, fps, beat2Start + 10, { damping: 14, stiffness: 130 });
  const cardBIn = sp(frame, fps, beat2Start + 20, { damping: 14, stiffness: 130 });
  const statusDone = frame >= 288;
  const BigNum: React.FC<{ children: React.ReactNode; dim?: boolean }> = ({ children }) => (
    <span style={{ fontFamily: F_DISPLAY, fontSize: 66, lineHeight: 0.9, color: C.ink, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>{children}</span>
  );
  const rowStyle = (active: boolean): React.CSSProperties => ({
    display: "flex",
    alignItems: "center",
    gap: 14,
    height: 146,
    borderBottom: "2px solid #19191922",
    position: "relative",
    background: active ? "#FABD0118" : "transparent",
    margin: "0 -14px",
    padding: "0 14px",
    borderRadius: 10,
  });
  return (
    <PaperBg>
      <TopNav step={6} active="v2-proof" />
      {/* ============ BEAT 1 — zoomed conversation evidence ============ */}
      {beat1 && (
        <div style={{ position: "absolute", inset: 0, opacity: out1 }}>
          <SceneHeading
            tag="06 · THE PROOF"
            tagBg={C.pink}
            title="SAME TASK. SAME MODEL. NEW LOOP."
            right={
              <MonoNote style={{ textAlign: "right" }}>
                SENTRY CONVERSATIONS · V2-FIXED
                <br />
                012_RETRY_DELAY · 6 LLM CALLS
              </MonoNote>
            }
          />
          <BrowserWindow
            left={225}
            top={184}
            width={1470}
            bodyH={688}
            url="dport.sentry.io · Conversations · v2-fixed-012_retry_delay-437a21ca"
            badge="V2 · 012"
            img="conv-v2.jpg"
            poses={poses1}
            progress={p1}
            backing={C.lime}
            backingRotate={1.3}
            rotate={-0.5}
            shadow={C.ink}
          >
            <div
              style={{
                position: "absolute",
                left: 26,
                top: 22,
                width: 530,
                background: C.cream,
                border: `3px solid ${C.ink}`,
                borderRadius: 14,
                boxShadow: `6px 6px 0 ${C.ink}`,
                padding: "14px 18px 15px",
                transform: `rotate(-1.3deg) scale(${0.8 + 0.2 * c1})`,
                transformOrigin: "left top",
                opacity: c1,
                zIndex: 5,
              }}
            >
              <MiniPill bg={C.lime} size={13} style={{ marginBottom: 8 }}>
                V2-FIXED · FINISHED
              </MiniPill>
              <div style={{ fontFamily: F_DISPLAY, fontSize: 38, lineHeight: 0.95, color: C.ink, whiteSpace: "nowrap" }}>6 CALLS · 11K TOKENS</div>
              <div style={{ fontFamily: F_BODY, fontWeight: 700, fontSize: 18, color: "#34322F", marginTop: 8 }}>
                v1 took 15 calls and 80K tokens. Errors: 0 again.
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: 26,
                top: 430,
                width: 780,
                background: C.yellow,
                border: `3px solid ${C.ink}`,
                borderRadius: 14,
                boxShadow: `6px 6px 0 ${C.ink}`,
                padding: "14px 18px 15px",
                transform: `rotate(-1.1deg) scale(${0.8 + 0.2 * c2})`,
                transformOrigin: "left center",
                opacity: Math.min(1, c2 * 1.5),
                zIndex: 6,
              }}
            >
              <MiniPill bg={C.cream} size={13} style={{ marginBottom: 8 }}>
                THE HARNESS SPEAKS · TURN 6
              </MiniPill>
              <div style={{ fontFamily: F_DISPLAY, fontSize: 36, lineHeight: 0.95, color: C.ink, whiteSpace: "nowrap" }}>RUN_PYTEST PASSES. FINISH NOW.</div>
              <div style={{ fontFamily: F_BODY, fontWeight: 700, fontSize: 17, lineHeight: 1.3, color: "#2B2926", marginTop: 8, whiteSpace: "nowrap" }}>
                “[harness] run_pytest passes. Finish now ... do not refactor or harden further.”
              </div>
            </div>
          </BrowserWindow>
        </div>
      )}
      {/* ============ BEAT 2 — before / after ============ */}
      {frame >= beat2Start && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: Math.min(1, in2 * 1.4),
            transform: `translateY(${(1 - in2) * 28}px)`,
          }}
        >
          <SceneHeading
            tag="06 · THE PROOF · TASK 012"
            tagBg={C.pink}
            title="012: BEFORE & AFTER."
            right={
              <MonoNote style={{ textAlign: "right" }}>
                retry_delay · exponential backoff
                <br />
                SAME MODEL: MUSE-EMBER-1.1 · SAME VERIFIER
              </MonoNote>
            }
          />
          {/* left board */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 190,
              width: 1190,
              height: 720,
              background: C.cream,
              border: `3px solid ${C.ink}`,
              borderRadius: 18,
              boxShadow: `11px 11px 0 ${C.ink}`,
              padding: "22px 30px 20px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              transform: `rotate(${-0.5 + (1 - boardIn) * -1.5}deg) translateY(${(1 - boardIn) * 40}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 12, borderBottom: `3px solid ${C.ink}` }}>
              <div style={{ fontFamily: F_DISPLAY, fontSize: 32, lineHeight: 1, color: C.ink }}>012_RETRY_DELAY</div>
              <div style={{ display: "flex", gap: 8 }}>
                <MiniPill bg={C.pinkSoft} size={13.5}>V1-BASELINE</MiniPill>
                <Arrow size={24} color={C.ink} stroke={4} />
                <MiniPill bg={C.lime} size={13.5}>V2-FIXED</MiniPill>
              </div>
            </div>
            {/* rows */}
            <div style={{ opacity: Math.min(1, rowIn(0) * 1.5), transform: `translateX(${(1 - rowIn(0)) * 24}px)` }}>
              <div style={rowStyle(false)}>
                <div style={{ width: 254 }}>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 34, lineHeight: 0.95, color: C.ink }}>TURNS</div>
                  <div style={{ fontFamily: F_BODY, fontWeight: 600, fontSize: 14.5, color: C.softInk, marginTop: 5 }}>LLM round trips</div>
                </div>
                <div style={{ width: 234 }}>
                  <BigNum>15</BigNum>
                </div>
                <Arrow size={44} color={C.purple} stroke={5.5} />
                <div style={{ width: 260, display: "flex", justifyContent: "center" }}>
                  <span style={{ fontFamily: F_DISPLAY, fontSize: 56, lineHeight: 0.9, color: C.ink, background: C.lime, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "4px 26px 8px", boxShadow: `4px 4px 0 ${C.ink}` }}>6</span>
                </div>
                <div style={{ marginLeft: "auto" }}>
                  <span style={{ display: "inline-block", fontFamily: F_DISPLAY, fontSize: 30, background: C.yellow, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "6px 14px 8px", boxShadow: `4px 4px 0 ${C.ink}`, transform: "rotate(1.5deg)", whiteSpace: "nowrap" }}>−60% turns</span>
                </div>
              </div>
            </div>
            <div style={{ opacity: Math.min(1, rowIn(1) * 1.5), transform: `translateX(${(1 - rowIn(1)) * 24}px)` }}>
              <div style={rowStyle(frame >= tokenStart && frame < 218)}>
                <div style={{ width: 254 }}>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 34, lineHeight: 0.95, color: C.ink }}>TOKENS</div>
                  <div style={{ fontFamily: F_BODY, fontWeight: 600, fontSize: 14.5, color: C.softInk, marginTop: 5 }}>input + output</div>
                </div>
                <div style={{ width: 234 }}>
                  <BigNum>80,535</BigNum>
                </div>
                <Arrow size={44} color={C.purple} stroke={5.5} />
                <div style={{ width: 260, display: "flex", justifyContent: "center" }}>
                  <span style={{ fontFamily: F_DISPLAY, fontSize: 56, lineHeight: 0.9, color: C.ink, background: C.lime, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "4px 20px 8px", boxShadow: `4px 4px 0 ${C.ink}`, minWidth: 152, textAlign: "center", boxSizing: "border-box" }}>
                    <CountUp from={0} to={11214} start={tokenStart + 2} dur={58} />
                  </span>
                </div>
                <div style={{ marginLeft: "auto", opacity: Math.min(1, deltaToken * 1.6), transform: `scale(${0.5 + 0.5 * deltaToken}) rotate(-2deg)` }}>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 38, background: C.pink, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "6px 14px 8px", boxShadow: `4px 4px 0 ${C.ink}`, whiteSpace: "nowrap" }}>−86.1%</div>
                </div>
              </div>
            </div>
            <div style={{ opacity: Math.min(1, rowIn(2) * 1.5), transform: `translateX(${(1 - rowIn(2)) * 24}px)` }}>
              <div style={rowStyle(frame >= latencyStart && frame < 284)}>
                <div style={{ width: 254 }}>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 34, lineHeight: 0.95, color: C.ink }}>LATENCY</div>
                  <div style={{ fontFamily: F_BODY, fontWeight: 600, fontSize: 14.5, color: C.softInk, marginTop: 5 }}>wall-clock per task</div>
                </div>
                <div style={{ width: 234 }}>
                  <BigNum>229.7s</BigNum>
                </div>
                <Arrow size={44} color={C.purple} stroke={5.5} />
                <div style={{ width: 260, display: "flex", justifyContent: "center" }}>
                  <span style={{ fontFamily: F_DISPLAY, fontSize: 56, lineHeight: 0.9, color: C.ink, background: C.lime, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "4px 20px 8px", boxShadow: `4px 4px 0 ${C.ink}`, minWidth: 152, textAlign: "center", boxSizing: "border-box" }}>
                    {frame >= latencyStart ? (
                      <CountUp from={0} to={21.9} start={latencyStart + 2} dur={44} format={(n) => `${n.toFixed(1)}s`} />
                    ) : (
                      <span style={{ opacity: 0.35 }}>—</span>
                    )}
                  </span>
                </div>
                <div style={{ marginLeft: "auto", opacity: Math.min(1, deltaLatency * 1.6), transform: `scale(${0.5 + 0.5 * deltaLatency}) rotate(2deg)` }}>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 38, background: C.yellow, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "6px 14px 8px", boxShadow: `4px 4px 0 ${C.ink}`, whiteSpace: "nowrap" }}>−90.5%</div>
                </div>
              </div>
            </div>
            {/* status strip */}
            <div
              style={{
                marginTop: "auto",
                height: 122,
                flexShrink: 0,
                border: `3px solid ${C.ink}`,
                borderRadius: 14,
                background: C.dark,
                display: "flex",
                alignItems: "center",
                padding: "0 22px",
                gap: 18,
                position: "relative",
                overflow: "visible",
              }}
            >
              <div style={{ color: C.lightText, width: 140 }}>
                <div style={{ fontFamily: F_DISPLAY, fontSize: 31, lineHeight: 0.95, color: C.lightText }}>STATUS</div>
                <div style={{ fontFamily: F_MONO, fontWeight: 600, fontSize: 11.5, color: "#A99ECB", marginTop: 5 }}>finished?</div>
              </div>
              <div style={{ transform: "rotate(-1.2deg)" }}>
                <div style={{ background: C.pink, color: C.ink, border: `2.5px solid ${C.ink}`, borderRadius: 10, padding: "9px 14px", fontFamily: F_BODY, fontWeight: 800, fontSize: 16.5, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
                  HIT 15-TURN CAP · UNFINISHED
                </div>
              </div>
              <Arrow size={38} color={C.lime} stroke={5} />
              {statusDone ? (
                <div style={{ transform: `rotate(${1 + (1 - finPop) * -8}deg) scale(${0.6 + 0.4 * finPop})`, display: "flex", alignItems: "center", gap: 10, background: C.lime, color: C.ink, border: `2.5px solid ${C.ink}`, borderRadius: 10, padding: "6px 18px 6px 12px", boxShadow: `4px 4px 0 ${C.cream}`, opacity: Math.min(1, finPop * 1.8) }}>
                  <Check size={36} color={C.ink} stroke={5} />
                  <span style={{ fontFamily: F_DISPLAY, fontSize: 37, lineHeight: 1, whiteSpace: "nowrap" }}>FINISHED · VERIFIER PASS</span>
                </div>
              ) : (
                <div style={{ border: "2.5px dashed #6F638F", color: "#A99ECB", borderRadius: 10, padding: "9px 18px", fontFamily: F_MONO, fontWeight: 700, fontSize: 16, letterSpacing: "0.06em" }}>
                  AND THIS TIME...?
                </div>
              )}
              {statusDone && (
                <>
                  <div style={{ position: "absolute", right: -18, top: -44, transform: `scale(${finPop}) rotate(12deg)` }}>
                    <Sparkle size={64} color={C.yellow} stroke={3.5} />
                  </div>
                  <div style={{ position: "absolute", left: 410, top: -34, transform: `scale(${finPop}) rotate(-10deg)` }}>
                    <Sparkle size={38} color={C.pink} stroke={3.2} />
                  </div>
                </>
              )}
            </div>
          </div>
          {/* right column */}
          <div style={{ position: "absolute", left: 1280, top: 190, width: 590, height: 720 }}>
            {/* evidence card */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 590,
                height: 356,
                background: C.cream,
                border: `3px solid ${C.ink}`,
                borderRadius: 18,
                boxShadow: `9px 9px 0 ${C.purple}`,
                padding: "18px 22px 16px",
                boxSizing: "border-box",
                transform: `rotate(${1 + (1 - cardAIn) * 4}deg) translateY(${(1 - cardAIn) * 36}px)`,
                opacity: Math.min(1, cardAIn * 1.5),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MiniPill bg={C.lime} size={13}>V2 RUN EXPORT</MiniPill>
                <MonoNote style={{ fontSize: 12 }}>eval/results/v2-fixed</MonoNote>
              </div>
              <div style={{ marginTop: 12, fontFamily: F_MONO, fontWeight: 600, fontSize: 19, lineHeight: 1.62, color: C.ink, whiteSpace: "nowrap" }}>
                <div>
                  <span style={{ color: C.softInk }}>finished</span>: <span style={{ background: C.lime, padding: "1px 6px", borderRadius: 4, border: "1.5px solid #191919" }}>true</span>
                </div>
                <div>
                  <span style={{ color: C.softInk }}>turns</span>: 6 &nbsp; <span style={{ color: C.softInk }}>tool_calls</span>: 6 &nbsp; <span style={{ color: C.softInk }}>errors</span>: 0
                </div>
                <div>
                  <span style={{ color: C.softInk }}>tokens</span>: 11214 <span style={{ color: C.softInk, fontSize: 15 }}>(8255 in / 2959 out)</span>
                </div>
                <div>
                  <span style={{ color: C.softInk }}>latency_s</span>: 21.858 &nbsp; <span style={{ color: C.softInk }}>passed</span>: <span style={{ background: C.lime, padding: "1px 6px", borderRadius: 4, border: "1.5px solid #191919" }}>true</span>
                </div>
              </div>
              <div style={{ marginTop: 14, background: C.dark, border: `2.5px solid ${C.ink}`, borderRadius: 12, padding: "11px 14px", fontFamily: F_MONO, fontWeight: 600, fontSize: 14.5, lineHeight: 1.45, color: C.lime, whiteSpace: "nowrap" }}>
                <span style={{ color: "#A99ECB" }}>verifier tail</span>
                <br />
                .... [100%] 4 passed in 0.25s
              </div>
            </div>
            {/* purple hint card */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 386,
                width: 590,
                height: 334,
                background: C.purple,
                border: `3px solid ${C.ink}`,
                borderRadius: 18,
                boxShadow: `9px 9px 0 ${C.ink}`,
                padding: "20px 24px 18px",
                boxSizing: "border-box",
                color: C.cream,
                transform: `rotate(${-1.2 - (1 - cardBIn) * 4}deg) translateY(${(1 - cardBIn) * 36}px)`,
                opacity: Math.min(1, cardBIn * 1.5),
              }}
            >
              <MiniPill bg={C.lime} size={13}>THE DIFFERENCE</MiniPill>
              <div style={{ fontFamily: F_DISPLAY, fontSize: 45, lineHeight: 0.95, marginTop: 10, color: C.cream }}>ONE HARNESS HINT.</div>
              <div style={{ background: C.cream, color: C.ink, border: `2.5px solid ${C.ink}`, borderRadius: 11, padding: "11px 14px", marginTop: 12, fontFamily: F_BODY, fontWeight: 600, fontSize: 16.5, lineHeight: 1.36, transform: "rotate(-0.6deg)" }}>
                "[harness] run_pytest passes. Finish now with a short summary ... do not refactor or harden further."
              </div>
              <div style={{ fontFamily: F_BODY, fontWeight: 700, fontSize: 17, marginTop: 14, color: C.cream, display: "flex", alignItems: "center", gap: 8 }}>
                <Check size={24} color={C.lime} stroke={4.5} /> Stop when it passes. Ship the fix.
              </div>
            </div>
          </div>
        </div>
      )}
      <SubtitleTrack scene="v2-proof" frame={frame} />
    </PaperBg>
  );
};

/* ================================================================== */
/* SCENE 7 — RECAP + DEMO + CLOSING                                    */
/* ================================================================== */
const BarPair: React.FC<{ v1: number; v2: number; start: number; active: boolean; delay2?: number }> = ({ v1, v2, start, active, delay2 = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = sp(frame, fps, start, { damping: 18, stiffness: 95 });
  const s2 = sp(frame, fps, start + 14 + delay2, { damping: 18, stiffness: 95 });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 10 }}>
      <div style={{ height: 14, background: "#19191912", borderRadius: 999, border: "2px solid #19191933", overflow: "hidden" }}>
        <div style={{ width: `${Math.min(1, s1) * v1 * 100}%`, height: "100%", background: active ? C.pink : "#F7A8DF", borderRadius: 999 }} />
      </div>
      <div style={{ height: 14, background: "#19191912", borderRadius: 999, border: "2px solid #19191933", overflow: "hidden" }}>
        <div style={{ width: `${Math.min(1, s2) * v2 * 100}%`, height: "100%", background: C.lime, borderRadius: 999 }} />
      </div>
    </div>
  );
};

export const TotalsScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  void duration;
  const DEMO_START = 456;
  const CLOSE_START = 600;
  // beat A fades
  const aOut = interpolate(frame, [452, 464], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bIn = sp(frame, fps, DEMO_START, { damping: 17, stiffness: 120 });
  const bOut = interpolate(frame, [592, 606], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // beat A animations
  const rowIn = (i: number) => sp(frame, fps, 4 + i * 8, { damping: 15, stiffness: 125 });
  const delta1 = sp(frame, fps, 219, { damping: 11, stiffness: 170 });
  const delta2 = sp(frame, fps, 366, { damping: 11, stiffness: 170 });
  const delta3 = sp(frame, fps, 422, { damping: 11, stiffness: 170 });
  const active1 = frame >= 10 && frame < 262;
  const active2 = frame >= 263 && frame < 414;
  const active3 = frame >= 414 && frame < 478;
  // beat B demo scroll
  const scroll = interpolate(frame, [532, 556], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const demoIn = sp(frame, fps, DEMO_START, { damping: 15, stiffness: 120 });
  const zeroBurst = sp(frame, fps, DEMO_START + 22, { damping: 11, stiffness: 150 });
  const demoNote = sp(frame, fps, DEMO_START + 32, { damping: 14, stiffness: 140 });
  // beat C closing
  const closeSlide = sp(frame, fps, CLOSE_START, { damping: 18, stiffness: 110, mass: 0.9 });
  const closeLine = (i: number) => sp(frame, fps, CLOSE_START + 8 + i * 5, { damping: 14, stiffness: 150 });
  const closePill = sp(frame, fps, CLOSE_START + 28, { damping: 12, stiffness: 160 });
  const closeMascot = sp(frame, fps, CLOSE_START + 16, { damping: 12, stiffness: 130 });
  const closeBurst = sp(frame, fps, CLOSE_START + 22, { damping: 11, stiffness: 160 });
  const bob = Math.sin((frame + 20) / 18) * 5;
  const RowShell: React.FC<{ i: number; active: boolean; bg?: string; children: React.ReactNode }> = ({ i, active, bg, children }) => {
    const s = rowIn(i);
    return (
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 218 + i * 226,
          width: 1780,
          height: 204,
          background: bg || C.cream,
          border: `3px solid ${C.ink}`,
          borderRadius: 16,
          boxShadow: active ? `12px 12px 0 ${C.ink}` : `7px 7px 0 ${C.ink}`,
          padding: "16px 28px 14px",
          boxSizing: "border-box",
          opacity: Math.min(1, s * 1.5),
          transform: `translateY(${(1 - s) * 34}px) translateX(${active ? 4 : 0}px)`,
          zIndex: active ? 5 : 2,
        }}
      >
        {children}
      </div>
    );
  };
  return (
    <PaperBg>
      <TopNav step={7} active="totals" />
      {/* ================= BEAT A — TOTALS ================= */}
      {frame < 468 && (
        <div style={{ position: "absolute", inset: 0, opacity: aOut }}>
          <SceneHeading
            tag="07 · THE RECAP · ALL 27 TASKS"
            tagBg={C.lime}
            title="SAME PASS RATE. WAY LESS BURN."
            right={
              <MonoNote style={{ textAlign: "right" }}>
                SAME MODEL: MUSE-EMBER-1.1
                <br />
                v1-baseline vs v2-fixed · hidden pytest verifier
              </MonoNote>
            }
          />
          {/* row 1 tokens */}
          <RowShell i={0} active={active1} bg={active1 ? "#FFF9E3" : C.cream}>
            <div style={{ display: "flex", alignItems: "center", height: 98 }}>
              <div style={{ width: 380 }}>
                <div style={{ fontFamily: F_DISPLAY, fontSize: 36, lineHeight: 0.95, color: C.ink }}>TOTAL TOKENS</div>
                <div style={{ fontFamily: F_BODY, fontWeight: 600, fontSize: 15.5, color: C.softInk, marginTop: 6 }}>all 27 tasks · input + output</div>
              </div>
              <div style={{ width: 320 }}>
                <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12.5, letterSpacing: "0.06em", color: C.softInk, marginBottom: 2 }}>V1-BASELINE</div>
                <div style={{ fontFamily: F_DISPLAY, fontSize: 64, lineHeight: 0.9, color: C.ink }}>307,130</div>
              </div>
              <div style={{ width: 84, display: "flex", justifyContent: "center" }}>
                <Arrow size={48} color={C.purple} stroke={5.5} />
              </div>
              <div>
                <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12.5, letterSpacing: "0.06em", color: C.softInk, marginBottom: 2 }}>V2-FIXED</div>
                <div style={{ display: "inline-block", fontFamily: F_DISPLAY, fontSize: 62, lineHeight: 0.9, color: C.ink, background: C.lime, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "5px 18px 9px", boxShadow: `4px 4px 0 ${C.ink}` }}>225,680</div>
              </div>
              <div style={{ marginLeft: "auto", opacity: Math.min(1, delta1 * 1.6), transform: `scale(${0.5 + 0.5 * delta1}) rotate(2deg)` }}>
                <div style={{ textAlign: "center", background: C.yellow, border: `3px solid ${C.ink}`, borderRadius: 14, boxShadow: `5px 5px 0 ${C.ink}`, padding: "8px 18px 10px", minWidth: 190 }}>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 42, lineHeight: 0.9 }}>−26.5%</div>
                  <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 13, marginTop: 4 }}>−81,450 TOKENS</div>
                </div>
              </div>
            </div>
            <BarPair v1={1} v2={225680 / 307130} start={20} active={active1} />
          </RowShell>
          {/* row 2 latency */}
          <RowShell i={1} active={active2} bg={active2 ? "#F2FFD6" : C.cream}>
            <div style={{ display: "flex", alignItems: "center", height: 98 }}>
              <div style={{ width: 380 }}>
                <div style={{ fontFamily: F_DISPLAY, fontSize: 36, lineHeight: 0.95, color: C.ink }}>P95 LATENCY</div>
                <div style={{ fontFamily: F_BODY, fontWeight: 600, fontSize: 15.5, color: C.softInk, marginTop: 6 }}>per task · wall-clock seconds</div>
              </div>
              <div style={{ width: 320 }}>
                <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12.5, letterSpacing: "0.06em", color: C.softInk, marginBottom: 2 }}>V1-BASELINE</div>
                <div style={{ fontFamily: F_DISPLAY, fontSize: 64, lineHeight: 0.9, color: C.ink }}>90.0s</div>
              </div>
              <div style={{ width: 84, display: "flex", justifyContent: "center" }}>
                <Arrow size={48} color={C.purple} stroke={5.5} />
              </div>
              <div>
                <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12.5, letterSpacing: "0.06em", color: C.softInk, marginBottom: 2 }}>V2-FIXED</div>
                <div style={{ display: "inline-block", fontFamily: F_DISPLAY, fontSize: 62, lineHeight: 0.9, color: C.ink, background: C.lime, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "5px 18px 9px", boxShadow: `4px 4px 0 ${C.ink}` }}>21.9s</div>
              </div>
              <div style={{ marginLeft: "auto", opacity: Math.min(1, delta2 * 1.6), transform: `scale(${0.5 + 0.5 * delta2}) rotate(-2deg)` }}>
                <div style={{ textAlign: "center", background: C.pink, border: `3px solid ${C.ink}`, borderRadius: 14, boxShadow: `5px 5px 0 ${C.ink}`, padding: "8px 18px 10px", minWidth: 190 }}>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 42, lineHeight: 0.9 }}>−75.7%</div>
                  <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 13, marginTop: 4 }}>68.1 SECONDS FASTER</div>
                </div>
              </div>
            </div>
            <BarPair v1={1} v2={21.9 / 90.0} start={270} active={active2} />
          </RowShell>
          {/* row 3 pass rate */}
          <RowShell i={2} active={active3} bg={active3 ? "#FFF2FB" : C.cream}>
            <div style={{ display: "flex", alignItems: "center", height: 98 }}>
              <div style={{ width: 380 }}>
                <div style={{ fontFamily: F_DISPLAY, fontSize: 36, lineHeight: 0.95, color: C.ink }}>PASS RATE HELD</div>
                <div style={{ fontFamily: F_BODY, fontWeight: 600, fontSize: 15.5, color: C.softInk, marginTop: 6 }}>hidden verifier · 27 bug-fix tasks</div>
              </div>
              <div style={{ width: 320 }}>
                <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12.5, letterSpacing: "0.06em", color: C.softInk, marginBottom: 2 }}>V1-BASELINE</div>
                <div style={{ fontFamily: F_DISPLAY, fontSize: 64, lineHeight: 0.9, color: C.ink }}>27/27</div>
              </div>
              <div style={{ width: 84, display: "flex", justifyContent: "center" }}>
                <div style={{ fontFamily: F_DISPLAY, fontSize: 34, color: C.softInk }}>=</div>
              </div>
              <div>
                <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 12.5, letterSpacing: "0.06em", color: C.softInk, marginBottom: 2 }}>V2-FIXED</div>
                <div style={{ display: "inline-block", fontFamily: F_DISPLAY, fontSize: 62, lineHeight: 0.9, color: C.ink, background: C.lime, border: `3px solid ${C.ink}`, borderRadius: 12, padding: "5px 18px 9px", boxShadow: `4px 4px 0 ${C.ink}` }}>27/27</div>
              </div>
              <div style={{ marginLeft: "auto", opacity: Math.min(1, delta3 * 1.6), transform: `scale(${0.5 + 0.5 * delta3}) rotate(1.5deg)` }}>
                <div style={{ textAlign: "center", background: C.lime, border: `3px solid ${C.ink}`, borderRadius: 14, boxShadow: `5px 5px 0 ${C.ink}`, padding: "8px 18px 10px", minWidth: 190 }}>
                  <div style={{ fontFamily: F_DISPLAY, fontSize: 42, lineHeight: 0.9 }}>0% REGRESSION</div>
                  <div style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 13, marginTop: 4 }}>100% BOTH RELEASES</div>
                </div>
              </div>
            </div>
            <BarPair v1={1} v2={1} start={422} active={active3} />
          </RowShell>
          <div style={{ position: "absolute", left: 72, top: 892, zIndex: 8 }}>
            <MonoNote>SOURCE: eval/results/comparison.json · FULL 27-TASK RUNS · DEC 13, 2026</MonoNote>
          </div>
          <div style={{ position: "absolute", right: 72, top: 892, zIndex: 8 }}>
            <MonoNote>NO CHERRY-PICKED TASKS · BOTH RELEASES HIDDEN-VERIFIER PASSED</MonoNote>
          </div>
        </div>
      )}
      {/* ================= BEAT B — LIVE DEMO ================= */}
      {frame >= DEMO_START && frame < 610 && (
        <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, bIn * 2.2) * bOut, transform: `translateY(${(1 - bIn) * 26}px)` }}>
          <div style={{ position: "absolute", left: 64, top: 114 }}>
            <Tag bg={C.yellow} size={16.5} style={{ marginBottom: 16 }}>
              ZERO-LOGIN TRACE &amp; EVAL EXPLORER
            </Tag>
            <div style={{ fontFamily: F_DISPLAY, fontSize: 70, lineHeight: 0.88, color: C.ink }}>
              PICK A TASK.
              <br />
              SEE THE
              <br />
              <span style={{ color: C.pink }}>DAMAGE.</span>
            </div>
            <div style={{ fontFamily: F_BODY, fontWeight: 500, fontSize: 20, lineHeight: 1.4, marginTop: 24, width: 640, color: "#302E2B" }}>
              Every one of the 27 tasks, both releases. Flip between v1 and v2, read the real verifier tail, copy the reproduce command. No login, no build step.
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: C.pink, border: `3px solid ${C.ink}`, borderRadius: 14, boxShadow: `6px 6px 0 ${C.ink}`, padding: "13px 20px", marginTop: 24, transform: "rotate(-1.2deg)" }}>
              <span style={{ fontFamily: F_MONO, fontWeight: 700, fontSize: 30, letterSpacing: "-0.01em", color: C.ink, whiteSpace: "nowrap" }}>0dvsh0.github.io/dracy</span>
              <Arrow size={30} color={C.ink} stroke={4.5} />
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 22 }}>
              <MiniPill bg={C.cream} size={13}>27 TASKS x 2 RELEASES</MiniPill>
              <MiniPill bg={C.cream} size={13}>REAL VERIFIER TAIL</MiniPill>
              <MiniPill bg={C.cream} size={13}>REPRODUCE STEPS</MiniPill>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${(1 - demoIn) * 70}px) scale(${0.95 + 0.05 * demoIn})`, transformOrigin: "82% 50%" }}>
            <BrowserWindow
              left={826}
              top={122}
              width={1026}
              bodyH={748}
              url="0dvsh0.github.io/dracy · no login required"
              badge="LIVE DEMO"
              rotate={-0.5}
              shadow={C.ink}
              zoomChildren={
                <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }}>
                  <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 748, transform: `translateY(${-scroll * 748}px)` }}>
                    <Img src={staticFile("img/demo-hero.jpg")} style={{ width: "100%", height: 748, objectFit: "fill", display: "block" }} />
                    <Img src={staticFile("img/demo-explorer.jpg")} style={{ width: "100%", height: 748, objectFit: "fill", display: "block" }} />
                  </div>
                </div>
              }
            />
          </div>
          {/* pops on frame */}
          <div style={{ position: "absolute", left: 1738, top: 62, zIndex: 45, transform: `scale(${zeroBurst}) rotate(${9 + (1 - zeroBurst) * 20}deg)` }}>
            <StarBurst size={162} fill={C.yellow} rotate={9} points={13}>
              <div style={{ fontFamily: F_DISPLAY, fontSize: 34, lineHeight: 0.9, color: C.ink }}>0 LOGIN</div>
              <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 10.5, letterSpacing: "0.06em", marginTop: 4 }}>JUST CLICK AROUND</div>
            </StarBurst>
          </div>
          <NoteCard
            bg={C.cream}
            rotate={-2.4}
            shadow={6}
            style={{
              left: 64,
              top: 660,
              width: 350,
              padding: "13px 18px 14px",
              zIndex: 46,
              opacity: Math.min(1, demoNote * 1.5),
              transform: `rotate(-2.2deg) scale(${0.82 + 0.18 * demoNote})`,
            }}
          >
            <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 14, letterSpacing: "0.05em" }}>TRY THE TASK PICKER</div>
            <div style={{ fontFamily: F_DISPLAY, fontSize: 26, lineHeight: 1.05, color: C.pink, marginTop: 4 }}>012_retry_delay BY DEFAULT</div>
          </NoteCard>
        </div>
      )}
      {/* ================= BEAT C — CLOSING CARD ================= */}
      {frame >= CLOSE_START && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: C.dark2,
            zIndex: 200,
            transform: `translateY(${(1 - closeSlide) * 1080}px)`,
            overflow: "hidden",
            color: C.cream,
          }}
        >
          <div style={{ position: "absolute", inset: 0, opacity: 0.05, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
          <DotGrid style={{ right: 64, top: 58, width: 220, height: 150, opacity: 0.22 }} color={C.cream} />
          <div style={{ position: "absolute", left: -140, bottom: -260, width: 520, height: 520, borderRadius: "50%", border: `44px solid ${C.purple}`, opacity: 0.5 }} />
          <div style={{ position: "absolute", right: -80, top: 180, width: 360, height: 360, borderRadius: "50%", background: C.purple, opacity: 0.22 }} />
          {/* top row */}
          <div style={{ position: "absolute", left: 72, top: 48, display: "flex", alignItems: "center", gap: 14 }}>
            <Img src={staticFile("img/sentry-logo-light.svg")} style={{ height: 27, display: "block" }} />
            <div style={{ width: 2, height: 28, background: C.cream, opacity: 0.7 }} />
            <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 11.5, letterSpacing: "0.09em", lineHeight: 1.25 }}>
              AGENT TRACING
              <br />
              CHALLENGE
            </div>
          </div>
          <div style={{ position: "absolute", right: 72, top: 46 }}>
            <Tag bg={C.lime} size={15}>BUILT WITH SENTRY · #SENTRYCHALLENGE</Tag>
          </div>
          {/* headline */}
          <div style={{ position: "absolute", left: 70, top: 150, width: 1370 }}>
            <Tag bg={C.pink} size={17} style={{ marginBottom: 22 }}>THE TAKEAWAY</Tag>
            <div style={{ fontFamily: F_DISPLAY, fontSize: 100, lineHeight: 0.88, color: C.cream }}>
              <div style={{ opacity: Math.min(1, closeLine(0) * 1.5), transform: `translateY(${(1 - closeLine(0)) * 28}px)` }}>IF YOUR TOOLS TAB</div>
              <div style={{ opacity: Math.min(1, closeLine(1) * 1.5), transform: `translateY(${(1 - closeLine(1)) * 28}px)` }}>
                IS{" "}
                <span style={{ display: "inline-block", background: C.lime, color: C.ink, padding: "0 16px 6px", border: `3px solid ${C.ink}`, boxShadow: `5px 5px 0 ${C.pink}`, transform: "rotate(-1.2deg)", marginTop: 8 }}>GREEN,</span>{" "}
                CHECK
              </div>
              <div style={{ opacity: Math.min(1, closeLine(2) * 1.5), transform: `translateY(${(1 - closeLine(2)) * 28}px)` }}>WHETHER ANYTHING</div>
              <div style={{ opacity: Math.min(1, closeLine(3) * 1.5), transform: `translateY(${(1 - closeLine(3)) * 28}px)` }}>
                <span style={{ display: "inline-block", background: C.pink, color: C.ink, padding: "0 18px 6px", border: `3px solid ${C.ink}`, boxShadow: `5px 5px 0 ${C.lime}`, transform: "rotate(-1.2deg)", marginTop: 8 }}>FINISHED.</span>
              </div>
            </div>
          </div>
          {/* URLs */}
          <div style={{ position: "absolute", left: 72, top: 678, display: "flex", alignItems: "center", gap: 16, opacity: Math.min(1, closePill * 1.5), transform: `translateY(${(1 - closePill) * 22}px)` }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: C.pink, color: C.ink, border: `3px solid ${C.cream}`, borderRadius: 12, boxShadow: "5px 5px 0 #724EFF", padding: "12px 20px", fontFamily: F_MONO, fontWeight: 700, fontSize: 27, whiteSpace: "nowrap" }}>
              0dvsh0.github.io/dracy
              <Arrow size={26} color={C.ink} stroke={4.5} />
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", background: "transparent", color: C.cream, border: `2.5px solid ${C.cream}`, borderRadius: 12, padding: "12px 18px", fontFamily: F_MONO, fontWeight: 600, fontSize: 21, whiteSpace: "nowrap" }}>
              github.com/0dvsh0/dracy
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", background: C.yellow, color: C.ink, border: `2.5px solid ${C.ink}`, borderRadius: 999, padding: "11px 18px", fontFamily: F_BODY, fontWeight: 800, fontSize: 17, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
              #SENTRYCHALLENGE
            </div>
          </div>
          <div style={{ position: "absolute", left: 72, top: 780, width: 1430, opacity: Math.min(1, closePill * 1.5) }}>
            <div style={{ fontFamily: F_BODY, fontWeight: 500, fontSize: 18.5, lineHeight: 1.45, color: "#BEB5DA" }}>
              An open-weight model (muse-ember-1.1) driving a ~190-line coding agent, traced end-to-end with Sentry AI Agents on 27 deterministic Python bug-fix tasks.
              <br />
              307,130 → 225,680 tokens · p95 90.0s → 21.9s · 27/27 passed before and after.
            </div>
          </div>
          {/* right mascot + burst */}
          <div style={{ position: "absolute", left: 1568, top: 86, zIndex: 5, transform: `scale(${closeBurst}) rotate(${8 + (1 - closeBurst) * 16}deg)` }}>
            <StarBurst size={196} fill={C.yellow} rotate={8} points={14}>
              <div style={{ fontFamily: F_DISPLAY, fontSize: 38, color: C.ink, lineHeight: 0.9 }}>−26.5%</div>
              <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 10.5, letterSpacing: "0.07em", marginTop: 5 }}>TOTAL TOKENS</div>
            </StarBurst>
          </div>
          <div style={{ position: "absolute", left: 1508, top: 292 + bob, zIndex: 6, transform: `scale(${0.55 + 0.45 * closeMascot})`, transformOrigin: "center bottom", opacity: Math.min(1, closeMascot * 2) }}>
            <GremlinMascot width={330} label="27/27 PASSED" />
          </div>
          <div style={{ position: "absolute", left: 1532, top: 742, zIndex: 7, opacity: Math.min(1, closeMascot * 1.5), transform: "rotate(-2.5deg)" }}>
            <div style={{ background: C.cream, color: C.ink, border: `3px solid ${C.ink}`, borderRadius: 14, boxShadow: `6px 6px 0 ${C.pink}`, padding: "12px 18px", width: 330 }}>
              <div style={{ fontFamily: F_BODY, fontWeight: 800, fontSize: 13, letterSpacing: "0.05em" }}>TASK 012 · ONE HARNESS HINT</div>
              <div style={{ fontFamily: F_DISPLAY, fontSize: 28, lineHeight: 1, marginTop: 4, color: C.purple }}>15 TO 6 TURNS. 80,535 TO 11,214.</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 1410, top: 690, zIndex: 8, transform: "rotate(-12deg)" }}>
            <Sparkle size={64} color={C.lime} stroke={3.5} />
          </div>
          <div style={{ position: "absolute", left: 1850, top: 610, zIndex: 8, transform: "rotate(10deg)" }}>
            <Sparkle size={44} color={C.pink} stroke={3.2} />
          </div>
        </div>
      )}
      <SubtitleTrack scene="totals" frame={frame} />
    </PaperBg>
  );
};
