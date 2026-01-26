import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/all";

const WindowWrapper = (Component: any, windowKey: any) => {
  const Wrapped = (props: any) => {
    const { focusWindow, windows } = useWindowStore() as any;
    const windowState = windows[windowKey] ?? {
      isOpen: false,
      zIndex: 0,
      isMaximized: false,
    };
    if (!windows[windowKey]) {
      console.warn(`Window key "${windowKey}" not found in store.`);
    }
    const { isOpen, zIndex, isMaximized } = windowState;
    const ref = useRef<HTMLElement>(null);
    const restoreRectRef = useRef<DOMRect | null>(null);

    useGSAP(() => {
      const el = ref.current;
      if (!el) return;

      const [instance] = Draggable.create(el, {
        onPress: () => focusWindow(windowKey),
      });

      return () => instance.kill();
    }, []);

    useGSAP(() => {
      const el = ref.current;
      if (!el) return;

      if (isOpen) {
        el.style.display = "block";
        gsap.fromTo(
          el,
          { scale: 0.8, opacity: 0, y: 40 },
          { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power4.out" },
        );
      } else {
        el.style.display = "none";
      }
    }, [isOpen]);

    useGSAP(() => {
      const el = ref.current;
      if (!el) return;

      if (isMaximized) {
        restoreRectRef.current = el.getBoundingClientRect();
        gsap.to(el, {
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          borderRadius: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      } else if (restoreRectRef.current) {
        const currentRect = restoreRectRef.current;
        gsap.to(el, {
          top: currentRect.top,
          left: currentRect.left,
          width: currentRect.width,
          height: currentRect.height,
          borderRadius: "0.5rem",
          duration: 0.3,
          ease: "power2.out",
        });
      }
    }, [isMaximized]);

    useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.style.display = isOpen ? "block" : "none";
    }, []);

    return (
      <section
        id={windowKey}
        ref={ref}
        style={{ zIndex }}
        className={`absolute bg-gray-800 text-white border border-gray-700 rounded-lg shadow-2xl`}
      >
        <Component {...props} />
      </section>
    );
  };

  Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;

  return Wrapped;
};

export default WindowWrapper;
