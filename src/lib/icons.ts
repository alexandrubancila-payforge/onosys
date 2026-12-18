/** 24×24 stroke icons drawn for this site. Add a path here instead of pulling in an icon library. */
export const ICONS = {
  plug: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
  swap: 'M4 9h13l-3-3M20 15H7l3 3',
  bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2',
  gauge: 'M4 16a8 8 0 1 1 16 0M12 16l4-5',
  menu: 'M6 4h12v16H6zM9 8h6M9 12h6M9 16h3',
  map: 'M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10zM12 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  phone: 'M6 3h4l1.5 5-2.2 1.3a11 11 0 0 0 5.4 5.4L16 12.5l5 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  next: 'M5 12h14M13 6l6 6-6 6',
  previous: 'M19 12H5M11 6l-6 6 6 6',
  down: 'M6 9l6 6 6-6',
  burger: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
}

export type IconName = keyof typeof ICONS
