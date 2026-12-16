/**
 * Decorative QR-style pattern generated from the ticket ID.
 * This is a DEMO visual only – it is not a real, scannable QR code.
 */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const SIZE = 21;

function inFinder(x, y) {
  const zones = [
    [0, 0],
    [SIZE - 7, 0],
    [0, SIZE - 7],
  ];
  return zones.some(([zx, zy]) => x >= zx && x < zx + 7 && y >= zy && y < zy + 7);
}

function finderOn(x, y) {
  const zones = [
    [0, 0],
    [SIZE - 7, 0],
    [0, SIZE - 7],
  ];
  for (const [zx, zy] of zones) {
    if (x >= zx && x < zx + 7 && y >= zy && y < zy + 7) {
      const lx = x - zx;
      const ly = y - zy;
      const ring = lx === 0 || ly === 0 || lx === 6 || ly === 6;
      const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
      return ring || core;
    }
  }
  return false;
}

export default function QRPlaceholder({ value }) {
  let seed = hash(value);
  const cells = [];
  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      let on;
      if (inFinder(x, y)) {
        on = finderOn(x, y);
      } else {
        seed = Math.imul(seed ^ (x * 31 + y * 17), 1103515245) + 12345;
        on = ((seed >>> 16) & 3) !== 0 && ((seed >>> 8) & 1) === 1;
      }
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
    }
  }

  return (
    <div className="qr">
      <svg viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`} role="img" aria-label="Demo QR-style pattern, not a real code">
        <g fill="currentColor">{cells}</g>
      </svg>
      <strong>SCAN AT CHECK-IN</strong>
      <small>Demo visual only</small>
    </div>
  );
}
