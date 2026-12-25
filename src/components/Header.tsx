import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useClock } from '../hooks/useClock';
import { limsService } from '../services/limsService';
import { HEADER_ACTIONS } from '../services/navigation';
import type { LimsNotification, LimsQuickResult } from '../types/lims';
import { Icon } from './Icon';
import { LabIconicsLogo } from './LabIconicsLogo';

interface HeaderProps {
  sidebarCollapsed: boolean;
  userName?: string;
  userRole?: string;
  onToggleSidebar: () => void;
  onBrandClick: () => void;
  onActionClick: (title: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  sidebarCollapsed,
  userName = 'User',
  userRole = 'Pending Assignment',
  onToggleSidebar,
  onBrandClick,
  onActionClick,
}) => {
  const clock = useClock();
  const label = sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifFilter, setNotifFilter] = useState<'all' | 'mine'>('all');
  const [notifs, setNotifs] = useState<LimsNotification[]>([]);
  const [readIds, setReadIds] = useState<Record<string, boolean>>({});
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  const [qjOpen, setQjOpen] = useState(false);
  const [qjQuery, setQjQuery] = useState('');
  const [qjResults, setQjResults] = useState<LimsQuickResult[]>([]);
  const qjInputRef = useRef<HTMLInputElement | null>(null);

  const [compactHC, setCompactHC] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('lims_compact_hc') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('lims-compact-hc', compactHC);
    try {
      window.localStorage.setItem('lims_compact_hc', compactHC ? '1' : '0');
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }, [compactHC]);

  const refreshNotifs = useCallback(() => {
    setNotifs(limsService.getNotifications());
  }, []);

  useEffect(() => {
    refreshNotifs();
    const timer = window.setInterval(refreshNotifs, 5000);
    return () => window.clearInterval(timer);
  }, [refreshNotifs]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setNotifOpen(false);
        setQjOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setQjOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener('keydown', onGlobalKey);
    return () => document.removeEventListener('keydown', onGlobalKey);
  }, []);

  useEffect(() => {
    if (!qjOpen) return;
    setQjResults(limsService.quickSearch(qjQuery));
    window.setTimeout(() => qjInputRef.current?.focus(), 20);
  }, [qjOpen, qjQuery]);

  useEffect(() => {
    if (!notifOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
    };
  }, [notifOpen]);

  const visibleNotifs = notifFilter === 'mine' ? notifs.filter((n) => n.mine) : notifs;
  const mineCount = notifs.filter((n) => n.mine).length;
  const unreadCount = visibleNotifs.filter((n) => !readIds[n.id]).length;

  const handleBellClick = () => {
    refreshNotifs();
    setQjOpen(false);
    setNotifOpen((prev) => !prev);
  };

  const handleMarkAllRead = () => {
    setReadIds((prev) => {
      const next = { ...prev };
      visibleNotifs.forEach((n) => {
        next[n.id] = true;
      });
      return next;
    });
  };

  const handleOpenNotif = (item: LimsNotification) => {
    setReadIds((prev) => ({ ...prev, [item.id]: true }));
    setNotifOpen(false);
    limsService.openNotification(item);
  };

  const handleSelectQj = (item: LimsQuickResult) => {
    setQjOpen(false);
    setQjQuery('');
    limsService.openQuickResult(item);
  };

  return (
    <>
      <header>
        <button
          type="button"
          id="navtg"
          aria-label={label}
          aria-expanded={!sidebarCollapsed}
          aria-controls="nav"
          title={label}
          onClick={onToggleSidebar}
        >
          <svg
            viewBox="0 0 24 24"
            width={18}
            height={18}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.9}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <button
          type="button"
          className="brand-link"
          id="brnd"
          title="Go to Dashboard"
          onClick={onBrandClick}
        >
          <LabIconicsLogo className="logo" size={32} />
          <div className="brand">
            LAB ICONICS<span className="brand-sub"> LIMS-ELN</span><small>v3.0</small>
          </div>
        </button>

        <div className="hr">
          <span id="clk" className="hr-clk">{clock}</span>
          <span className="hr-inst">Instance - 3.1b |</span>
          <span className="hr-user">{userName.toUpperCase()}</span>
          <span className="hr-role">{userRole}</span>
          <span className="hi" id="hi">
            <button
              type="button"
              className={`hc-tgl${compactHC ? ' on' : ''}`}
              data-act="CompactHighContrast"
              title={compactHC ? 'Switch to Standard Density' : 'Switch to High-Contrast Compact Mode'}
              aria-label="Toggle High-Contrast Compact Mode"
              aria-pressed={compactHC}
              onClick={() => setCompactHC((prev) => !prev)}
            >
              <svg
                viewBox="0 0 24 24"
                className="hic"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.9}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
              </svg>
            </button>

            <button
              type="button"
              data-act="QuickJump"
              title="Quick Jump Search (Ctrl+K)"
              aria-label="Quick Jump Search"
              onClick={() => {
                setNotifOpen(false);
                setQjOpen(true);
              }}
            >
              <Icon name="search" className="hic" />
            </button>

            <span className="nbell-wrap" ref={wrapRef}>
              <button
                type="button"
                className={`nbell-btn${notifOpen ? ' on' : ''}`}
                data-act="Notifications"
                title="Notifications"
                aria-label={`Notifications${unreadCount ? ` (${unreadCount} unread)` : ''}`}
                aria-expanded={notifOpen}
                onClick={handleBellClick}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="hic"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                {unreadCount > 0 && (
                  <span className="nbell-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>
                )}
              </button>

              {notifOpen && (
                <div className="nbell-pop" role="dialog" aria-label="EM Notifications">
                  <div className="nbell-hd">
                    <b>Alerts ({visibleNotifs.length})</b>
                    <div className="nbell-hact">
                      <button type="button" onClick={refreshNotifs}>Refresh</button>
                      {unreadCount > 0 && (
                        <button type="button" onClick={handleMarkAllRead}>Mark read</button>
                      )}
                    </div>
                  </div>
                  <div className="nbell-seg">
                    <button
                      type="button"
                      className={notifFilter === 'all' ? 'on' : ''}
                      onClick={() => setNotifFilter('all')}
                    >
                      All ({notifs.length})
                    </button>
                    <button
                      type="button"
                      className={notifFilter === 'mine' ? 'on' : ''}
                      onClick={() => setNotifFilter('mine')}
                    >
                      My Assigned ({mineCount})
                    </button>
                  </div>
                  <div className="nbell-list">
                    {visibleNotifs.length === 0 ? (
                      <div className="nbell-empty">
                        {notifFilter === 'mine'
                          ? 'No alerts assigned directly to you.'
                          : 'All caught up! No overdue tasks or elapsed timers.'}
                      </div>
                    ) : (
                      visibleNotifs.map((n) => (
                        <button
                          type="button"
                          key={n.id}
                          className={`nbell-item sev-${n.sev}${readIds[n.id] ? ' read' : ''}`}
                          onClick={() => handleOpenNotif(n)}
                        >
                          <span className="nbell-dot" aria-hidden="true" />
                          <span className="nbell-body">
                            <span className="nbell-ttl">{n.title}</span>
                            <span className="nbell-sub">{n.sub}</span>
                            <span className="nbell-meta">{n.meta}</span>
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </span>

            {HEADER_ACTIONS.map((action) => (
              <button
                key={action.title}
                type="button"
                data-act={action.title}
                title={action.title}
                aria-label={action.title}
                onClick={() => onActionClick(action.title)}
              >
                <Icon name={action.icon} className="hic" />
              </button>
            ))}
          </span>
        </div>
      </header>

      {qjOpen && (
        <div
          className="qj-ov"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Jump Search"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQjOpen(false);
          }}
        >
          <div className="qj-box">
            <div className="qj-inw">
              <Icon name="search" className="qj-ic" />
              <input
                ref={qjInputRef}
                type="text"
                placeholder="Jump to Sample ID, Schedule, Location, or COA..."
                value={qjQuery}
                onChange={(e) => setQjQuery(e.target.value)}
              />
              <button type="button" className="qj-esc" onClick={() => setQjOpen(false)}>
                ESC
              </button>
            </div>
            <div className="qj-list">
              {qjResults.length === 0 ? (
                <div className="qj-empty">No matching samples, schedules, locations, or COAs.</div>
              ) : (
                qjResults.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    className="qj-item"
                    onClick={() => handleSelectQj(r)}
                  >
                    <span className={`qj-tag k-${r.kind.toLowerCase()}`}>{r.kind}</span>
                    <span className="qj-body">
                      <b>{r.title}</b>
                      <small>{r.sub}</small>
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
