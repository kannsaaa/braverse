"use client";

import { useCallback, useEffect, useState } from "react";
import { APP_CATALOG } from "@/data/portfolio";
import type { AppId, WindowBounds, WindowState } from "@/types/os";

const STORAGE_KEY = "brajos-window-positions-v1";
const TOP_BAR_HEIGHT = 32;
const DOCK_CLEARANCE = 92;

function getViewportSize() {
  if (typeof window === "undefined") {
    return { width: 1280, height: 760 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

function clampBounds(bounds: WindowBounds, minSize: { width: number; height: number }): WindowBounds {
  const vp = getViewportSize();
  const maxW = Math.max(minSize.width, vp.width - 24);
  const maxH = Math.max(minSize.height, vp.height - TOP_BAR_HEIGHT - DOCK_CLEARANCE);

  const width = Math.min(Math.max(bounds.width, minSize.width), maxW);
  const height = Math.min(Math.max(bounds.height, minSize.height), maxH);

  const minX = 12;
  const maxX = Math.max(minX, vp.width - width - 12);
  const minY = TOP_BAR_HEIGHT + 8;
  const maxY = Math.max(minY, vp.height - DOCK_CLEARANCE - 44);

  const x = Math.min(Math.max(bounds.x, minX), maxX);
  const y = Math.min(Math.max(bounds.y, minY), maxY);

  return { x, y, width, height };
}

function buildInitialBounds(id: AppId, indexOffset: number): WindowBounds {
  const meta = APP_CATALOG.find((a) => a.id === id)!;
  const vp = getViewportSize();
  const cascade = (indexOffset % 5) * 28;
  const width = Math.min(meta.defaultSize.width, Math.max(meta.minSize.width, vp.width - 96));
  const height = Math.min(
    meta.defaultSize.height,
    Math.max(meta.minSize.height, vp.height - TOP_BAR_HEIGHT - DOCK_CLEARANCE - 24)
  );
  const x = Math.round((vp.width - width) / 2) + cascade - 32;
  const y = Math.round(TOP_BAR_HEIGHT + (vp.height - TOP_BAR_HEIGHT - DOCK_CLEARANCE - height) / 2) + cascade - 18;
  return clampBounds({ x, y, width, height }, meta.minSize);
}

function createInitialWindows(): Record<AppId, WindowState> {
  const record = {} as Record<AppId, WindowState>;
  APP_CATALOG.forEach((app, idx) => {
    record[app.id] = {
      id: app.id,
      title: app.windowTitle,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10 + idx,
      bounds: buildInitialBounds(app.id, idx),
    };
  });
  return record;
}

export function useWindowManager() {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(() => createInitialWindows());
  const [topZ, setTopZ] = useState(30);
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>(null);
  const [hasLoadedPrefs, setHasLoadedPrefs] = useState(false);

  // Restore saved window positions on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<Record<AppId, WindowBounds>>;
        setWindows((prev) => {
          const next = { ...prev };
          for (const app of APP_CATALOG) {
            const b = saved[app.id];
            if (b && typeof b.x === "number" && typeof b.y === "number") {
              next[app.id] = {
                ...next[app.id],
                bounds: clampBounds(b, app.minSize),
              };
            }
          }
          return next;
        });
      } else {
        // Re-center defaults against real client viewport
        setWindows((prev) => {
          const next = { ...prev };
          APP_CATALOG.forEach((app, idx) => {
            next[app.id] = {
              ...next[app.id],
              bounds: buildInitialBounds(app.id, idx),
            };
          });
          return next;
        });
      }
    } catch {
      // Ignore invalid localStorage
    } finally {
      setHasLoadedPrefs(true);
    }
  }, []);

  // Persist window bounds when updated
  useEffect(() => {
    if (!hasLoadedPrefs) return;
    try {
      const saved: Partial<Record<AppId, WindowBounds>> = {};
      for (const app of APP_CATALOG) {
        saved[app.id] = windows[app.id].bounds;
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage quota issues
    }
  }, [windows, hasLoadedPrefs]);

  // Keep open windows inside viewport on resize
  useEffect(() => {
    const onResize = () => {
      setWindows((prev) => {
        const next = { ...prev };
        for (const app of APP_CATALOG) {
          next[app.id] = {
            ...next[app.id],
            bounds: clampBounds(prev[app.id].bounds, app.minSize),
          };
        }
        return next;
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const focusWindow = useCallback(
    (id: AppId) => {
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => ({
          ...prev,
          [id]: {
            ...prev[id],
            zIndex: nextZ,
            isMinimized: false,
          },
        }));
        return nextZ;
      });
      setActiveWindowId(id);
    },
    []
  );

  const openWindow = useCallback(
    (id: AppId) => {
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => {
          const current = prev[id];
          const openCount = Object.values(prev).filter((w) => w.isOpen).length;
          const meta = APP_CATALOG.find((a) => a.id === id)!;
          return {
            ...prev,
            [id]: {
              ...current,
              isOpen: true,
              isMinimized: false,
              zIndex: nextZ,
              bounds: current.isOpen
                ? current.bounds
                : clampBounds(current.bounds || buildInitialBounds(id, openCount), meta.minSize),
            },
          };
        });
        return nextZ;
      });
      setActiveWindowId(id);
    },
    []
  );

  const closeWindow = useCallback((id: AppId) => {
    setWindows((prev) => {
      const next = {
        ...prev,
        [id]: {
          ...prev[id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      };
      const remaining = Object.values(next)
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      setActiveWindowId(remaining[0]?.id ?? null);
      return next;
    });
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    setWindows((prev) => {
      const next = {
        ...prev,
        [id]: {
          ...prev[id],
          isMinimized: true,
        },
      };
      const remaining = Object.values(next)
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      setActiveWindowId(remaining[0]?.id ?? null);
      return next;
    });
  }, []);

  const toggleMaximizeWindow = useCallback((id: AppId) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMaximized: !prev[id].isMaximized,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
      return nextZ;
    });
    setActiveWindowId(id);
  }, []);

  const updateWindowBounds = useCallback((id: AppId, bounds: WindowBounds) => {
    const meta = APP_CATALOG.find((a) => a.id === id)!;
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        bounds: clampBounds(bounds, meta.minSize),
      },
    }));
  }, []);

  const closeAllWindows = useCallback(() => {
    setWindows((prev) => {
      const next = { ...prev };
      for (const app of APP_CATALOG) {
        next[app.id] = {
          ...next[app.id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        };
      }
      return next;
    });
    setActiveWindowId(null);
  }, []);

  const minimizeAllWindows = useCallback(() => {
    setWindows((prev) => {
      const next = { ...prev };
      for (const app of APP_CATALOG) {
        if (next[app.id].isOpen) {
          next[app.id] = { ...next[app.id], isMinimized: true };
        }
      }
      return next;
    });
    setActiveWindowId(null);
  }, []);

  const resetWindowLayout = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setWindows((prev) => {
      const next = { ...prev };
      APP_CATALOG.forEach((app, idx) => {
        next[app.id] = {
          ...next[app.id],
          isMaximized: false,
          bounds: buildInitialBounds(app.id, idx),
        };
      });
      return next;
    });
  }, []);

  const handleDockClick = useCallback(
    (id: AppId) => {
      const win = windows[id];
      if (!win.isOpen) {
        openWindow(id);
      } else if (win.isMinimized) {
        focusWindow(id);
      } else if (activeWindowId === id) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    },
    [windows, activeWindowId, openWindow, focusWindow, minimizeWindow]
  );

  return {
    windows,
    topZ,
    activeWindowId,
    openWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    focusWindow,
    updateWindowBounds,
    closeAllWindows,
    minimizeAllWindows,
    resetWindowLayout,
    handleDockClick,
  };
}
