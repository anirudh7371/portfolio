import Image from "next/image";

type Tint = "teal" | "violet" | "coral" | "blue" | "lime";

type ShotProps = { src?: string; focus?: string };

function ScreenShot({ src, focus = "50% 0%" }: { src: string; focus?: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="300px"
      style={{ objectFit: "cover", objectPosition: focus }}
    />
  );
}

const TINTS: Record<Tint, { hero: string; cta: string; chip: string }> = {
  teal: { hero: "linear-gradient(135deg,#0f766e,#14b8a6)", cta: "#0d9488", chip: "#99f6e4" },
  violet: { hero: "linear-gradient(135deg,#6d28d9,#a78bfa)", cta: "#7c3aed", chip: "#ddd6fe" },
  coral: { hero: "linear-gradient(135deg,#e11d48,#fb7185)", cta: "#e11d48", chip: "#fecdd3" },
  blue: { hero: "linear-gradient(135deg,#1d4ed8,#60a5fa)", cta: "#2563eb", chip: "#bfdbfe" },
  lime: { hero: "linear-gradient(135deg,#3f6212,#a3e635)", cta: "#65a30d", chip: "#d9f99d" },
};

export function MiniUi({ tint, variant = "site" }: { tint: Tint; variant?: "site" | "app" | "dash" }) {
  const t = TINTS[tint];
  return (
    <div className="mk-ui">
      <div className="mk-ui-top">
        <span className="mk-ui-dot" style={{ background: t.cta }} />
        <span className="mk-ui-bar" style={{ width: "34%" }} />
        <span className="mk-ui-bar" style={{ width: "18%", marginLeft: "auto" }} />
      </div>
      <div className="mk-ui-hero" style={{ background: t.hero }}>
        <span
          style={{
            position: "absolute",
            left: "10%",
            top: "18%",
            width: "46%",
            height: "16%",
            borderRadius: 6,
            background: "rgba(255,255,255,.85)",
          }}
        />
        <span
          style={{
            position: "absolute",
            left: "10%",
            top: "42%",
            width: "30%",
            height: "10%",
            borderRadius: 6,
            background: "rgba(255,255,255,.5)",
          }}
        />
        <span
          style={{
            position: "absolute",
            left: "10%",
            bottom: "16%",
            width: "26%",
            height: "14%",
            borderRadius: 999,
            background: "rgba(28,28,28,.85)",
          }}
        />
        {variant === "dash" && (
          <>
            <span style={{ position: "absolute", right: "8%", top: "16%", width: "26%", height: "60%", borderRadius: 8, background: "rgba(255,255,255,.28)" }} />
            <span style={{ position: "absolute", right: "12%", bottom: "22%", width: "18%", height: "30%", borderRadius: 5, background: "rgba(255,255,255,.8)" }} />
          </>
        )}
        {variant === "app" && (
          <span style={{ position: "absolute", right: "10%", top: "20%", width: "34%", aspectRatio: "1", borderRadius: "50%", border: "6px solid rgba(255,255,255,.7)", borderTopColor: "rgba(255,255,255,.25)" }} />
        )}
      </div>
      <div className="mk-ui-lines">
        <span />
        <span />
        <span />
      </div>
      <div className="mk-ui-cta" style={{ background: t.cta }} />
    </div>
  );
}

export function MonitorMockup({ tint = "teal", variant, src, focus }: { tint?: Tint; variant?: "site" | "app" | "dash" } & ShotProps) {
  return (
    <div className="mk mk-monitor">
      <div className="mk-screen">
        {src ? <ScreenShot src={src} focus={focus} /> : <MiniUi tint={tint} variant={variant} />}
      </div>
    </div>
  );
}

export function PhoneMockup({
  tint = "violet",
  variant = "app",
  tilt = "r",
  src,
  focus,
}: {
  tint?: Tint;
  variant?: "site" | "app" | "dash";
  tilt?: "l" | "r";
} & ShotProps) {
  return (
    <div className={`mk mk-phone ${tilt === "l" ? "mk-phone-tilt-l" : "mk-phone-tilt-r"}`}>
      <div className="mk-screen">
        {src ? <ScreenShot src={src} focus={focus} /> : <MiniUi tint={tint} variant={variant} />}
      </div>
    </div>
  );
}

export function LaptopMockup({ tint = "blue", tilt = false, variant, src, focus }: { tint?: Tint; tilt?: boolean; variant?: "site" | "app" | "dash" } & ShotProps) {
  return (
    <div className={`mk mk-laptop ${tilt ? "mk-laptop-tilt" : ""}`}>
      <div className="mk-screen">
        {src ? <ScreenShot src={src} focus={focus} /> : <MiniUi tint={tint} variant={variant} />}
      </div>
    </div>
  );
}
