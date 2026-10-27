// Places an element at Figma coordinates (in Figma pixels) inside a .frame — see styles/page.css
export const at = (x, y, w) => ({ '--x': x, '--y': y, ...(w && { '--w': w }) })

// Same, but anchored to the frame's right edge: r is the gap to the right side
export const atRight = (r, y, w) => ({ '--r': r, '--y': y, ...(w && { '--w': w }) })
