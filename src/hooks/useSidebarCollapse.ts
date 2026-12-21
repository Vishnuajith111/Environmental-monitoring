import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'em.nav.collapsed';

function readInitialCollapsed(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function persistCollapsed(value: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? '1' : '0');
  } catch {
    // ignore storage quota / sandbox restrictions
  }
}

export function useSidebarCollapse() {
  const [collapsed, setCollapsed] = useState<boolean>(readInitialCollapsed);
  const [peeking, setPeeking] = useState<boolean>(false);
  const navRef = useRef<HTMLElement | null>(null);
  const hotzoneRef = useRef<HTMLDivElement | null>(null);

  const toggle = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      persistCollapsed(next);
      setPeeking(false);
      return next;
    });
  }, []);

  const hidePeek = useCallback(() => {
    setPeeking(false);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-c', collapsed);
    document.body.classList.toggle('nav-peek', collapsed && peeking);
  }, [collapsed, peeking]);

  useEffect(() => {
    let t1: number | undefined;
    let t2: number | undefined;
    let t3: number | undefined;
    let lastX: number | null = null;
    let acc = 0;

    const hz = hotzoneRef.current;
    const nv = navRef.current;
    if (!hz || !nv) return;

    const onHzEnter = () => {
      window.clearTimeout(t2);
      t1 = window.setTimeout(() => {
        if (document.body.classList.contains('nav-c')) setPeeking(true);
      }, 120);
    };
    const onHzLeave = () => {
      window.clearTimeout(t1);
      t2 = window.setTimeout(() => {
        if (!nv.matches(':hover')) setPeeking(false);
      }, 250);
    };
    const onNavEnter = () => {
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
    const onNavLeave = (e: MouseEvent) => {
      window.clearTimeout(t1);
      t2 = window.setTimeout(() => {
        if (!nv.matches(':hover')) setPeeking(false);
      }, 250);
      if (document.body.classList.contains('nav-c') || e.buttons) return;
      if (e.clientX >= nv.getBoundingClientRect().right - 2) {
        window.clearTimeout(t3);
        t3 = window.setTimeout(() => {
          if (!nv.matches(':hover')) {
            persistCollapsed(true);
            setCollapsed(true);
            setPeeking(false);
          }
        }, 250);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPeeking(false);
    };
    const onMouseMove = (e: MouseEvent) => {
      if (e.buttons) return;
      const dx = lastX === null ? 0 : e.clientX - lastX;
      lastX = e.clientX;
      acc = dx && (!acc || Math.sign(dx) === Math.sign(acc)) ? acc + dx : dx;
      if (document.body.classList.contains('nav-c') && e.clientX <= 40 && acc <= -12) {
        acc = 0;
        persistCollapsed(false);
        setCollapsed(false);
        setPeeking(false);
      }
    };

    hz.addEventListener('mouseenter', onHzEnter);
    hz.addEventListener('mouseleave', onHzLeave);
    nv.addEventListener('mouseenter', onNavEnter);
    nv.addEventListener('mouseleave', onNavLeave);
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousemove', onMouseMove);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      hz.removeEventListener('mouseenter', onHzEnter);
      hz.removeEventListener('mouseleave', onHzLeave);
      nv.removeEventListener('mouseenter', onNavEnter);
      nv.removeEventListener('mouseleave', onNavLeave);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return { collapsed, peeking, toggle, hidePeek, navRef, hotzoneRef };
}
