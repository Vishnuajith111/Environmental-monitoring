import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'em.nav.collapsed';
const MOBILE_QUERY = '(max-width: 900px)';

function readInitialCollapsed(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function readIsMobile(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(MOBILE_QUERY).matches;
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
  const [isMobile, setIsMobile] = useState<boolean>(readIsMobile);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const navRef = useRef<HTMLElement | null>(null);
  const hotzoneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(MOBILE_QUERY);
    const apply = () => {
      const m = mq.matches;
      setIsMobile(m);
      if (!m) {
        setMobileOpen(false);
      } else {
        setPeeking(false);
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const toggle = useCallback(() => {
    if (readIsMobile()) {
      setMobileOpen((prev) => !prev);
      setPeeking(false);
      return;
    }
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

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-c', !isMobile && collapsed);
    document.body.classList.toggle('nav-peek', !isMobile && collapsed && peeking);
    document.body.classList.toggle('nav-m-open', isMobile && mobileOpen);
  }, [collapsed, peeking, isMobile, mobileOpen]);

  useEffect(() => {
    return () => {
      document.body.classList.remove('nav-m-open', 'nav-peek');
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPeeking(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (isMobile) return;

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
    document.addEventListener('mousemove', onMouseMove);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      hz.removeEventListener('mouseenter', onHzEnter);
      hz.removeEventListener('mouseleave', onHzLeave);
      nv.removeEventListener('mouseenter', onNavEnter);
      nv.removeEventListener('mouseleave', onNavLeave);
      document.removeEventListener('mousemove', onMouseMove);
    };
  }, [isMobile]);

  return {
    collapsed,
    peeking,
    isMobile,
    mobileOpen,
    toggle,
    hidePeek,
    closeMobile,
    navRef,
    hotzoneRef,
  };
}
