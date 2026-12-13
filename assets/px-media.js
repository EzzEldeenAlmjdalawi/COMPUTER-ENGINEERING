/* Imagery layer: line icons (Lucide, ISC) + course emblems. Design by Code Nexus · v9 CE refine */
(function () {
  'use strict';
/* CE line icons — paths from Lucide (ISC License, lucide.dev). Monochrome, inherit currentColor. */
var CE_ICONS = {
  "home": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  "folder": '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  "folder-open": '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
  "heart": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  "smartphone": '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  "git-fork": '<circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"/><path d="M12 12v3"/>',
  "book": '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  "book-open": '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  "calendar": '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  "target": '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  "graduation-cap": '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  "flame": '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  "hourglass": '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
  "party": '<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>',
  "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  "clipboard": '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  "palette": '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>',
  "pencil": '<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>',
  "eraser": '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
  "image": '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  "hand": '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  "save": '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  "circle-x": '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  "landmark": '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  "alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  "trophy": '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  "star": '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  "sparkles": '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
  "library": '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  "thumbs-up": '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
  "trending-up": '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  "trending-down": '<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>',
  "alarm": '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/>',
  "timer": '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
  "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  "dot": '<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',
  "atom": '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
  "monitor": '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  "monitor-play": '<path d="M10 7.75a.75.75 0 0 1 1.14-.64l3.6 2.25a.75.75 0 0 1 0 1.28l-3.6 2.25A.75.75 0 0 1 10 12.25z"/><path d="M12 17v4"/><path d="M8 21h8"/><rect x="2" y="3" width="20" height="14" rx="2"/>',
  "compass": '<path d="M10 4V2"/><path d="m14 4-1-2"/><circle cx="12" cy="5" r="2"/><path d="m12 7-6 13"/><path d="m12 7 6 13"/><path d="M6.6 14.4a8 8 0 0 0 10.8 0"/>',
  "microscope": '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  "calculator": '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  "sigma": '<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"/>',
  "chart": '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  "puzzle": '<path d="M15.39 4.39a1 1 0 0 0 1.68-.47 2.5 2.5 0 1 1 3.01 3.01 1 1 0 0 0-.47 1.68l1.68 1.68a2.41 2.41 0 0 1 0 3.42l-1.61 1.61a.98.98 0 0 1-.84.28c-.47-.07-.8-.48-.97-.92a2.5 2.5 0 1 0-3.21 3.21c.44.17.85.5.92.97a.98.98 0 0 1-.28.84l-1.61 1.61a2.41 2.41 0 0 1-3.42 0l-1.68-1.68a1 1 0 0 0-1.68.47 2.5 2.5 0 1 1-3.01-3.01 1 1 0 0 0 .47-1.68l-1.68-1.68a2.41 2.41 0 0 1 0-3.42l1.61-1.61a.98.98 0 0 1 .84-.28c.47.07.8.48.97.92a2.5 2.5 0 1 0 3.21-3.21c-.44-.17-.85-.5-.92-.97a.98.98 0 0 1 .28-.84l1.61-1.61a2.41 2.41 0 0 1 3.42 0z"/>',
  "flask": '<path d="M14 2v6a2 2 0 0 0 .25.97l5.5 10.06A2 2 0 0 1 18 22H6a2 2 0 0 1-1.75-2.97l5.5-10.06A2 2 0 0 0 10 8V2"/><path d="M6.45 15h11.1"/><path d="M8.5 2h7"/>',
  "signal": '<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',
  "lock": '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  "settings": '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  "database": '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  "list-tree": '<path d="M21 12h-8"/><path d="M21 6H8"/><path d="M21 18h-8"/><path d="M3 6v4c0 1.1.9 2 2 2h3"/><path d="M3 10v6c0 1.1.9 2 2 2h3"/>',
  "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  "cpu": '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  "circuit": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M11 9h4a2 2 0 0 0 2-2V3"/><circle cx="9" cy="9" r="2"/><path d="M7 21v-4a2 2 0 0 1 2-2h4"/><circle cx="15" cy="15" r="2"/>',
  "battery": '<rect width="16" height="10" x="2" y="7" rx="2"/><line x1="22" x2="22" y1="11" y2="13"/><line x1="6" x2="6" y1="11" y2="13"/><line x1="10" x2="10" y1="11" y2="13"/>',
  "plug": '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  "sliders": '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  "radio-tower": '<path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/>',
  "keyboard": '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
  "bot": '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  "camera": '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  "laptop": '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  "message": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  "ruler": '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
  "briefcase": '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  "moon": '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  "scale": '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  "scroll": '<path d="M15 12h-5"/><path d="M15 8h-5"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>',
  "building": '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  "leaf": '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  "map": '<path d="M14.1 6.11a2 2 0 0 0 1.79 0l3.66-1.83A1 1 0 0 1 21 5.17v12.76a1 1 0 0 1-.55.9l-4.56 2.28a2 2 0 0 1-1.79 0l-4.21-2.1a2 2 0 0 0-1.79 0l-3.66 1.83A1 1 0 0 1 3 19.95V7.18a1 1 0 0 1 .55-.9l4.56-2.28a2 2 0 0 1 1.79 0z"/><path d="M15 5.76v15"/><path d="M9 3.24v15"/>',
  "pen": '<path d="M12 20h9"/><path d="M16.38 3.62a1 1 0 0 1 3 3L7.37 18.64a2 2 0 0 1-.85.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.85z"/>',
  "heart-pulse": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  "zap": '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  "brain": '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.6 6.5a3 3 0 0 0 .4-1.5"/><path d="M6 5a3 3 0 0 0 .4 1.5"/>',
  "presentation": '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  "key": '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
  "link": '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  "megaphone": '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  "package": '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.7 4.4a2 2 0 0 0 2 0L20.7 7"/>',
  "rocket": '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  "phone": '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  "mail": '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  "eye": '<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
  "flag": '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  "magnet": '<path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"/><path d="m5 8 4 4"/><path d="m12 15 4 4"/>',
  "video": '<path d="m16 13 5.22 3.48a.5.5 0 0 0 .78-.42V7.94a.5.5 0 0 0-.76-.43L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  "headphones": '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  "gamepad": '<line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/>',
  "school": '<path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 3.45 1.97A1 1 0 0 1 22 12.85V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.15a1 1 0 0 1 .55-.88L6 10"/><path d="M18 5v17"/><path d="m4 6 7.1-3.77a2 2 0 0 1 1.8 0L20 6"/><path d="M6 5v17"/><circle cx="12" cy="9" r="2"/>',
  "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
};
/* Fluent emoji name -> line icon */
var CE_ICON_MAP = {
  'file-folder':'folder','open-file-folder':'folder-open','white-heart':'heart','green-heart':'heart','yellow-heart':'heart',
  'mobile-phone-with-arrow':'smartphone','mobile-phone':'smartphone','deciduous-tree':'git-fork',
  'blue-book':'book','orange-book':'book','green-book':'book','closed-book':'book','ledger':'book','notebook':'book',
  'calendar':'calendar','spiral-calendar':'calendar','tear-off-calendar':'calendar','bullseye':'target','open-book':'book-open',
  'graduation-cap':'school','fire':'flame','hourglass-not-done':'hourglass','party-popper':'party','memo':'file-text',
  'page-facing-up':'file-text','spiral-notepad':'file-text','clipboard':'clipboard','bookmark-tabs':'clipboard','artist-palette':'palette',
  'pencil':'pencil','writing-hand':'pen','broom':'eraser','framed-picture':'image','hand-with-fingers-splayed':'hand',
  'floppy-disk':'save','computer-disk':'cpu','check-mark-button':'circle-check','cross-mark':'circle-x','classical-building':'landmark',
  'warning':'alert','globe-with-meridians':'globe','world-map':'map','trophy':'trophy','star':'star','glowing-star':'star',
  'sparkles':'sparkles','books':'library','thumbs-up':'thumbs-up','chart-increasing':'trending-up','chart-decreasing':'trending-down',
  'alarm-clock':'alarm','stopwatch':'timer','timer-clock':'timer','magnifying-glass-tilted-left':'search',
  'blue-circle':'dot','green-circle':'dot','yellow-circle':'dot','red-circle':'dot','atom-symbol':'atom',
  'desktop-computer':'monitor','television':'monitor-play','lab-coat':'compass','microscope':'microscope','abacus':'calculator',
  'input-numbers':'sigma','bar-chart':'chart','puzzle-piece':'puzzle','test-tube':'flask','alembic':'flask','goggles':'flask',
  'antenna-bars':'signal','locked-with-key':'lock','locked':'lock','key':'key','gear':'settings','nut-and-bolt':'settings',
  'card-file-box':'database','card-index-dividers':'list-tree','hammer-and-wrench':'wrench','wrench':'wrench','toolbox':'wrench',
  'control-knobs':'circuit','level-slider':'sliders','battery':'battery','electric-plug':'plug','high-voltage':'circuit',
  'satellite-antenna':'radio-tower','radio':'radio-tower','keyboard':'keyboard','computer-mouse':'cpu','robot':'bot',
  'camera':'camera','movie-camera':'video','video-camera':'video','clapper-board':'video','film-frames':'video','laptop':'laptop','man-technologist':'laptop',
  'speech-balloon':'message','triangular-ruler':'ruler','straight-ruler':'ruler','compass':'compass','briefcase':'briefcase',
  'star-and-crescent':'moon','balance-scale':'scale','scroll':'scroll','mosque':'building','kaaba':'building','school':'school',
  'olive':'leaf','deciduous':'leaf','adhesive-bandage':'heart-pulse','brain':'brain','man-teacher':'presentation','woman-teacher':'presentation',
  'link':'link','megaphone':'megaphone','package':'package','rocket':'rocket','shield':'shield','telephone-receiver':'phone',
  'envelope-with-arrow':'mail','eye':'eye','chequered-flag':'flag','triangular-flag':'flag','round-pushpin':'flag','magnet':'magnet',
  'headphone':'headphones','joystick':'gamepad','hundred-points':'trophy','handshake':'users','label':'clipboard','light-bulb':'sparkles',
  'telescope':'search','money-bag':'briefcase','house':'home','dna':'atom','gem-stone':'star','tomato':'timer','card':'clipboard'
};
function ceIconSVG(fluent, cls) {
  var k = CE_ICON_MAP[fluent] || (CE_ICONS[fluent] ? fluent : 'book');
  return '<svg class="ce-ic ' + (cls || '') + '" data-ic="' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + CE_ICONS[k] + '</svg>';
}

  var me = document.currentScript || document.querySelector('script[src*="px-media.js"]');
  var BASE = (me ? me.getAttribute('src').replace(/assets\/px-media\.js.*$/, '') : '') + 'assets/img/fx/';
  function src(n) { return BASE + n + '.svg'; }
  /* v9 (CE refine): one consistent monochrome line-icon set replaces the Fluent emoji images. */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function img(n, cls, alt) {
    var tpl = document.createElement('template');
    tpl.innerHTML = ceIconSVG(n, cls || 'px-emo');
    var s = tpl.content.firstChild;
    if (alt) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', alt); s.removeAttribute('aria-hidden'); }
    return s;
  }
  /* static <img src=".../img/fx/NAME.svg"> written in the HTML or by other scripts */
  function swapStatic(root) {
    var list = root.querySelectorAll ? root.querySelectorAll('img[src*="img/fx/"]') : [];
    for (var i = 0; i < list.length; i++) {
      var im = list[i], m = (im.getAttribute('src') || '').match(/img\/fx\/([a-z0-9-]+)\.svg/);
      if (!m) continue;
      var s = img(m[1], (im.className || '') + ' px-emo');
      s.setAttribute('class', s.getAttribute('class') + ' ce-ic--box');
      im.replaceWith(s);
    }
  }
  /* ---------- course emblems ---------- */
  var RULES = [
    [/مختبر الفيزياء|physics lab/i, 'atom-symbol'],
    [/introduction to computers?|مقدمة في الحاسوب/i, 'desktop-computer'],
    [/introduction to engineering|مقدمة في الهندسة/i, 'lab-coat'],
    [/research|بحث علمي|البحث العلمي/i, 'microscope'],
    [/calculus|تفاضل/i, 'abacus'],
    [/linear algebra|جبر/i, 'input-numbers'],
    [/numerical|عددية/i, 'input-numbers'],
    [/probab|statist|احتمال|إحصاء/i, 'bar-chart'],
    [/discrete|متقطعة/i, 'puzzle-piece'],
    [/differential|معادلات/i, 'chart-increasing'],
    [/physics|فيزياء/i, 'atom-symbol'],
    [/chemi|كيمياء/i, 'test-tube'],
    [/data ?com|اتصالات|تراسل/i, 'antenna-bars'],
    [/network|شبكات/i, 'globe-with-meridians'],
    [/secur|أمن/i, 'locked-with-key'],
    [/operating|تشغيل/i, 'gear'],
    [/database|قواعد البيانات/i, 'card-file-box'],
    [/data struct|algorithm|هياكل|خوارزم/i, 'card-index-dividers'],
    [/software eng|هندسة البرمجيات/i, 'hammer-and-wrench'],
    [/vhdl|hardware desc|hdl|توصيف/i, 'computer-disk'],
    [/digital design|logic|تصميم منطقي|التصميم المنطقي|تصميم رقمي/i, 'control-knobs'],
    [/digital electronic|electronic|إلكترون/i, 'battery'],
    [/circuit|دوائر|كهربائية/i, 'electric-plug'],
    [/signal|إشارات/i, 'antenna-bars'],
    [/control|تحكم/i, 'level-slider'],
    [/embedded|مدمجة|microcontroller|متحكم/i, 'satellite-antenna'],
    [/assembly|تجميع|microprocessor|معالجات/i, 'keyboard'],
    [/architecture|organization|معمارية|تنظيم الحاسوب/i, 'desktop-computer'],
    [/\bai\b|artificial|ذكاء|deep|\bdl\b|machine|تعلم/i, 'robot'],
    [/image|\bdip\b|vision|صور|رؤية/i, 'camera'],
    [/programming|برمجة|c\+\+|java|python/i, 'laptop'],
    [/english|إنجليزي/i, 'speech-balloon'],
    [/drawing|رسم/i, 'triangular-ruler'],
    [/workshop|ورش/i, 'toolbox'],
    [/training|تدريب/i, 'briefcase'],
    [/graduation|project|مشروع|تخرج/i, 'trophy'],
    [/selected|topics|مواضيع/i, 'sparkles'],
    [/قرآن|quran/i, 'open-book'],
    [/عقيدة/i, 'star-and-crescent'],
    [/فقه/i, 'balance-scale'],
    [/حديث/i, 'scroll'],
    [/سيرة/i, 'mosque'],
    [/فلسطين/i, 'olive'],
    [/النظم الإسلامية/i, 'classical-building'],
    [/العالم الإسلامي/i, 'world-map'],
    [/عربية|arabic|النحو/i, 'writing-hand'],
    [/إسعاف|first aid/i, 'adhesive-bandage']
  ];
  function emblemFor(name) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(name)) return RULES[i][1];
    return 'books';
  }
  window.pxEmblemFor = emblemFor;
  function addEmblem(card, nameEl, where) {
    if (!card || card.querySelector(':scope > .px-emb, .px-emb[data-k]')) return;
    var n = (nameEl && nameEl.textContent || '').trim(); if (!n) return;
    var w = document.createElement('span'); w.className = 'px-emb'; w.setAttribute('data-k', '1');
    w.appendChild(img(emblemFor(n)));
    where(w);
  }
  function emblems(root) {
    root.querySelectorAll('.subject-card .subject-info-left').forEach(function (el) {
      if (el.parentNode.querySelector('.px-emb')) return;
      addEmblem(el.parentNode, el.querySelector('.subject-name'), function (w) { el.parentNode.insertBefore(w, el); });
    });
    root.querySelectorAll('.search-result-card .search-card-header').forEach(function (el) {
      if (el.querySelector('.px-emb')) return;
      addEmblem(el, el.querySelector('.search-card-name'), function (w) { el.insertBefore(w, el.firstChild); });
    });
    root.querySelectorAll('.req-card .req-icon-box').forEach(function (box) {
      if (box.querySelector('img, svg.ce-ic')) return;
      var t = box.parentNode.querySelector('.req-course-title');
      box.innerHTML = ''; box.appendChild(img(emblemFor(t ? t.textContent : ''))); box.classList.add('px-has-img');
    });
  }

  /* ---------- emoji -> Fluent ---------- */
  var EMO = {
    '📁': 'file-folder', '🤍': 'white-heart', '📲': 'mobile-phone-with-arrow', '🌳': 'deciduous-tree', '📘': 'blue-book', '📅': 'calendar',
    '📙': 'orange-book', '🎯': 'bullseye', '📖': 'open-book', '🎓': 'graduation-cap', '🔥': 'fire', '⏳': 'hourglass-not-done', '💚': 'green-heart',
    '🎉': 'party-popper', '📝': 'memo', '🎨': 'artist-palette', '✏': 'pencil', '🧹': 'broom', '🖼': 'framed-picture', '🖐': 'hand-with-fingers-splayed',
    '💾': 'floppy-disk', '✅': 'check-mark-button', '🏛': 'classical-building', '⚠': 'warning', '🌐': 'globe-with-meridians', '🏆': 'trophy', '⭐': 'star',
    '💛': 'yellow-heart', '📋': 'clipboard', '📚': 'books', '📄': 'page-facing-up', '📕': 'closed-book', '📒': 'ledger', '📗': 'green-book', '👍': 'thumbs-up',
    '❌': 'cross-mark', '📈': 'chart-increasing', '📉': 'chart-decreasing', '⏰': 'alarm-clock', '🔍': 'magnifying-glass-tilted-left', '✨': 'sparkles',
    '🔵': 'blue-circle', '🟢': 'green-circle', '🟡': 'yellow-circle', '🔴': 'red-circle'
  };
  var keys = Object.keys(EMO).sort(function (a, b) { return b.length - a.length; });
  var RX = new RegExp('(' + keys.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')\\uFE0F?', 'g');
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, SELECT: 1, TITLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };
  function skip(node) {
    for (var p = node.parentNode; p && p !== document.body; p = p.parentNode) {
      if (p.nodeType !== 1) continue;
      if (SKIP[p.tagName] || p.isContentEditable || p.id === 'app' || p.hasAttribute('data-v-app') || p.namespaceURI === 'http://www.w3.org/2000/svg' || p.classList.contains('pxl')) return true;
    }
    return false;
  }
  function emoji(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) { RX.lastIndex = 0; if (RX.test(n.nodeValue) && !skip(n)) list.push(n); }
    list.forEach(function (t) {
      var frag = document.createDocumentFragment(), s = t.nodeValue, last = 0, m;
      RX.lastIndex = 0;
      while ((m = RX.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        frag.appendChild(img(EMO[m[1]], 'px-emo ce-ic--inline')); last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(frag, t);
    });
  }

  /* ---------- page heroes ---------- */
  var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var YEARS = { 'firstyear.html': ['atom-symbol', 'books', 'triangular-ruler'], 'secndyear.html': ['high-voltage', 'electric-plug', 'laptop'], 'thirdyear.html': ['desktop-computer', 'control-knobs', 'card-file-box'], 'fourthyear.html': ['globe-with-meridians', 'gear', 'satellite-antenna'], 'fifthyear.html': ['graduation-cap', 'robot', 'trophy'] };
  var TOOLS = { 'gpa-calculator.html': 'abacus', 'final-calculator.html': 'bullseye', 'schedule-builder.html': 'spiral-calendar', 'degree-tracker.html': 'deciduous-tree', 'search.html': 'magnifying-glass-tilted-left', 'quran-wird.html': 'open-book', 'university-requirements.html': 'classical-building' };
  /* v8: illustrated banners for tool pages (2x WebP with SVG fallback) */
  var BANNERS = {
    'gpa-calculator.html': ['tool-gpa', 'main.gpa-main-content', 'prepend'],
    'final-calculator.html': ['tool-final', '.final-calc-container', 'prepend'],
    'schedule-builder.html': ['tool-schedule', '.schedule-container', 'prepend'],
    'degree-tracker.html': ['tool-degree', '.tracker-container', 'prepend'],
    'search.html': ['tool-search', '.search-hero-section .container', 'prepend'],
    'quran-wird.html': ['tool-quran', '.quran-announcement-card', 'before'],
    'university-requirements.html': ['tool-requirements', 'header h1', 'parent-prepend'],
    'study-tools.html': ['tool-study', '#app', 'before']
  };
  /* v10: designed banner (pattern + line emblem) replaces the illustrated art — lighter and calmer */
  var BANNER_IC = { 'tool-gpa': 'calculator', 'tool-final': 'target', 'tool-schedule': 'calendar', 'tool-degree': 'list-tree', 'tool-search': 'search', 'tool-quran': 'book-open', 'tool-requirements': 'landmark', 'tool-study': 'pen' };
  function banner() {
    var cfg = BANNERS[file]; if (!cfg || document.querySelector('.px-tban')) return;
    var target = document.querySelector(cfg[1]); if (!target) return;
    var fig = document.createElement('figure'); fig.className = 'px-tban ce-tban'; fig.setAttribute('aria-hidden', 'true');
    fig.innerHTML = '<span class="ce-tban__ring"></span><span class="ce-tban__emb">' + ceIconSVG(BANNER_IC[cfg[0]] || 'book') + '</span>';
    if (cfg[2] === 'prepend') target.insertBefore(fig, target.firstChild);
    else if (cfg[2] === 'before') target.parentNode.insertBefore(fig, target);
    else if (cfg[2] === 'parent-prepend') target.parentNode.insertBefore(fig, target.parentNode.firstChild);
  }
  function heroes() {
    try { banner(); } catch (e) {}
    var yh = document.querySelector('.year-header-hero');
    if (yh && YEARS[file] && !yh.querySelector('.px-yart')) {
      var a = document.createElement('div'); a.className = 'px-yart'; a.setAttribute('aria-hidden', 'true');
      YEARS[file].forEach(function (n, i) { var s = document.createElement('span'); s.className = 'px-yart__' + i; s.appendChild(img(n, 'px-emo')); a.appendChild(s); });
      yh.appendChild(a);
    }
    var sb = document.querySelector('.subpage-hero-banner');
    if (sb && !sb.querySelector('.px-sart')) {
      var t = (sb.querySelector('.subpage-title') || {}).textContent || document.title;
      var kind = /lec|محاضر/i.test(t + file) ? 'man-teacher' : /slide/i.test(t + file) ? 'television' : /chapter|book/i.test(t + file) ? 'open-book' : /lab|مختبر/i.test(t + file) ? 'goggles' : 'books';
      var b = document.createElement('div'); b.className = 'px-sart'; b.setAttribute('aria-hidden', 'true');
      var big = document.createElement('span'); big.className = 'px-sart__main'; big.appendChild(img(emblemFor(t), 'px-emo'));
      var sm = document.createElement('span'); sm.className = 'px-sart__kind'; sm.appendChild(img(kind, 'px-emo'));
      b.appendChild(big); b.appendChild(sm); sb.appendChild(b);
      var title = sb.querySelector('.subpage-title'); if (title) title.classList.add('px-has-art');
    }
    if (TOOLS[file]) {
      var h1 = document.querySelector('main h1, .page-header h1, h1');
      RX.lastIndex = 0;
      if (h1 && !h1.querySelector('.px-h1img') && !RX.test(h1.textContent)) {
        var fa = h1.querySelector('i[class*="fa-"]');
        var im = img(TOOLS[file], 'px-emo px-h1img');
        if (fa) fa.replaceWith(im); else h1.insertBefore(im, h1.firstChild);
      }
    }
  }

  var selfMutating = false;
  function run(root) {
    if (!root || root.nodeType !== 1) return;
    selfMutating = true;
    try { swapStatic(root); emblems(root); emoji(root); } catch (e) { /* never break the page */ }
    selfMutating = false;
  }
  function boot() {
    try { heroes(); } catch (e) {}
    run(document.body);
    var queue = [], pending = false;
    new MutationObserver(function (muts) {
      if (selfMutating) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t.nodeType === 1 && (t.closest && (t.closest('#app') || t.closest('.pxl')))) continue;
        var added = muts[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          if (added[j].nodeType === 1 && !(added[j].classList && (added[j].classList.contains('px-emo') || added[j].classList.contains('px-emb') || added[j].classList.contains('ce-ic')))) {
            queue.push(added[j]);
          }
        }
      }
      if (queue.length && !pending) {
        pending = true;
        requestAnimationFrame(function () {
          pending = false;
          var batch = queue.splice(0);
          for (var k = 0; k < batch.length; k++) run(batch[k]);
        });
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
