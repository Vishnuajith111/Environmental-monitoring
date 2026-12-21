export const ICON_PATHS: Record<string, string> = {
  flask:
    '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
  boxes:
    '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  column:
    '<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M8 8h8M8 16h8"/>',
  layers:
    '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  map:
    '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  list:
    '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  beaker:
    '<path d="M6 3h12M7 3v16a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V3"/><path d="M7 11h10"/>',
  drop:
    '<path d="M12 3c4 5 7 8.5 7 12a7 7 0 0 1-14 0c0-3.5 3-7 7-12z"/>',
  archive:
    '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M9.5 14h5"/>',
  tag:
    '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.4" fill="currentColor" stroke="none"/>',
  dish:
    '<ellipse cx="12" cy="14" rx="8" ry="4"/><path d="M4 14v-3c0-2.2 3.6-4 8-4s8 1.8 8 4v3"/><circle cx="9.5" cy="13.5" r=".7" fill="currentColor"/><circle cx="14" cy="14.5" r=".7" fill="currentColor"/>',
  monitor:
    '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><circle cx="12" cy="10" r="2.2"/>',
  display:
    '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M8 20h8M12 17v3"/>',
  star:
    '<path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.9 6.6 19.8l1-6.1L3.2 9.4l6.1-.9z"/>',
  pin:
    '<path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',
  cal:
    '<rect x="3" y="5" width="18" height="16" rx="1.5"/><path d="M3 9.5h18M8 3v4M16 3v4"/>',
  tube:
    '<path d="M9 3h6M10 3v13a2 2 0 0 0 4 0V3M10 11h4"/>',
  scope:
    '<path d="M14.5 4l3 3-6.5 6.5-3-3zM6 17h12M9 17v3M15 17v3M11 13.5L9 17"/>',
  check:
    '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.3 2.3 4.8-5"/>',
  cert:
    '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h6M9 15h4"/><circle cx="15.5" cy="17" r="2"/>',
  chart:
    '<path d="M4 20h16M7 16v-5M12 16V8M17 16v-3"/>',
  cr: '<path d="M9 6l6 6-6 6"/>',
  cd: '<path d="M6 9l6 6 6-6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  users:
    '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20a6 6 0 0 1 12 0M15 20a5 5 0 0 1 6-4.5"/>',
  filec:
    '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M14 3l5 5v3"/><circle cx="17" cy="17" r="4"/><path d="M17 15v2l1.5 1"/>',
  user:
    '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><circle cx="12" cy="9.5" r="3.2" style="fill:var(--hd)" stroke="none"/><path d="M5.8 18.5a7 7 0 0 1 12.4 0A9.9 9.9 0 0 1 12 22a9.9 9.9 0 0 1-6.2-3.5z" style="fill:var(--hd)" stroke="none"/>',
  out:
    '<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 8l4 4-4 4M19 12H9"/>',
  print:
    '<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7"/>',
  dl: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  sort: '<path d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4"/>',
  lines: '<path d="M4 6h16M4 12h11M4 18h6"/>',
  grid:
    '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
  linec: '<path d="M4 4v16h16"/><path d="M7 15l4-5 4 3 4-6"/>',
  barc:
    '<path d="M4 20h16"/><rect x="5.5" y="12" width="3" height="8" fill="currentColor" stroke="none"/><rect x="10.5" y="6" width="3" height="14" fill="currentColor" stroke="none"/><rect x="15.5" y="10" width="3" height="10" fill="currentColor" stroke="none"/>',
  piec: '<circle cx="12" cy="12" r="8"/><path d="M12 4v8h8"/>',
  refresh: '<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 4v7h-7"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="M9.5 13.5L8 21l4-2 4 2-1.5-7.5"/>',
  pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
  dch: '<path d="M6 6l6 6 6-6M6 13l6 6 6-6"/>',
};
