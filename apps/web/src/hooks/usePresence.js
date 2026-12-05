import { useEffect, useState } from "react";

export function usePresence(open, duration = 260) {
  const [mounted, setMounted] = useState(open);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let frame;
    let nextFrame;
    let timer;

    if (open) {
      frame = window.requestAnimationFrame(() => {
        setMounted(true);
        nextFrame = window.requestAnimationFrame(() => setActive(true));
      });
    } else {
      frame = window.requestAnimationFrame(() => setActive(false));
      timer = window.setTimeout(() => setMounted(false), duration);
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (nextFrame) window.cancelAnimationFrame(nextFrame);
      if (timer) window.clearTimeout(timer);
    };
  }, [duration, open]);

  return { mounted, active };
}
