import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";

type Phase = "loading" | "finishing" | "idle";

export function SiteLoading() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("loading");
  const [showLabel, setShowLabel] = useState(false);
  const labelTimer = useRef<number | undefined>(undefined);
  const finishTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const clearTimers = () => {
      window.clearTimeout(labelTimer.current);
      window.clearTimeout(finishTimer.current);
    };
    const start = () => {
      clearTimers();
      setPhase("loading");
      setShowLabel(false);
      labelTimer.current = window.setTimeout(() => setShowLabel(true), 450);
    };
    const finish = () => {
      clearTimers();
      setPhase("finishing");
      setShowLabel(false);
      finishTimer.current = window.setTimeout(() => setPhase("idle"), 320);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    router.events.on("routeChangeStart", start);
    router.events.on("routeChangeComplete", finish);
    router.events.on("routeChangeError", finish);
    return () => {
      clearTimers();
      window.removeEventListener("load", finish);
      router.events.off("routeChangeStart", start);
      router.events.off("routeChangeComplete", finish);
      router.events.off("routeChangeError", finish);
    };
  }, [router.events]);

  if (phase === "idle") return null;
  return (
    <div className={`site-loading site-loading--${phase}`} role="status" aria-live="polite">
      <span className="site-loading__track" aria-hidden="true"><span className="site-loading__thread" /></span>
      {showLabel && <span className="site-loading__label"><b>VASTRAA</b><span>Finding your next piece</span></span>}
      <span className="sr-only">{phase === "loading" ? "Loading page" : "Page loaded"}</span>
    </div>
  );
}
