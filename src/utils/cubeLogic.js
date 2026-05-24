// ─────────────────────────────────────────────────────────────────────────────
// CUBE STATE
//
// Each face is an array of 9 "sticker IDs".
// A sticker ID encodes its HOME face + HOME index, e.g. "F:3", "B:7", "U:0".
// When the cube is solved every sticker sits at its home position.
// When moves are applied the IDs travel with the cubies — this is what lets
// the renderer look up the correct image tile for any cubie face in any state.
//
// Face index layout (looking directly at the face from outside):
//
//   0 1 2
//   3 4 5
//   6 7 8
//
// ─────────────────────────────────────────────────────────────────────────────

export function initCube() {
  const faces = ['U','D','F','B','L','R'];
  const cube = {};
  for (const f of faces) {
    cube[f] = Array.from({ length: 9 }, (_, i) => `${f}:${i}`);
  }
  return cube;
}

function cloneCube(cube) {
  return {
    U: [...cube.U], D: [...cube.D],
    F: [...cube.F], B: [...cube.B],
    L: [...cube.L], R: [...cube.R],
  };
}

// ── face-rotation helpers ─────────────────────────────────────────────────────

function rotateCW(f) {
  return [f[6],f[3],f[0], f[7],f[4],f[1], f[8],f[5],f[2]];
}
function rotateCCW(f) {
  return [f[2],f[5],f[8], f[1],f[4],f[7], f[0],f[3],f[6]];
}
function rotate180(f) { return rotateCW(rotateCW(f)); }

// ── individual moves ──────────────────────────────────────────────────────────

function moveU(c) {
  const n = cloneCube(c);
  n.U = rotateCW(c.U);
  [n.F[0],n.F[1],n.F[2]] = [c.L[0],c.L[1],c.L[2]];
  [n.L[0],n.L[1],n.L[2]] = [c.B[0],c.B[1],c.B[2]];
  [n.B[0],n.B[1],n.B[2]] = [c.R[0],c.R[1],c.R[2]];
  [n.R[0],n.R[1],n.R[2]] = [c.F[0],c.F[1],c.F[2]];
  return n;
}
function moveD(c) {
  const n = cloneCube(c);
  n.D = rotateCW(c.D);
  [n.F[6],n.F[7],n.F[8]] = [c.R[6],c.R[7],c.R[8]];
  [n.R[6],n.R[7],n.R[8]] = [c.B[6],c.B[7],c.B[8]];
  [n.B[6],n.B[7],n.B[8]] = [c.L[6],c.L[7],c.L[8]];
  [n.L[6],n.L[7],n.L[8]] = [c.F[6],c.F[7],c.F[8]];
  return n;
}
function moveF(c) {
  const n = cloneCube(c);
  n.F = rotateCW(c.F);
  [n.U[6],n.U[7],n.U[8]] = [c.L[8],c.L[5],c.L[2]];
  [n.R[0],n.R[3],n.R[6]] = [c.U[6],c.U[7],c.U[8]];
  [n.D[2],n.D[1],n.D[0]] = [c.R[0],c.R[3],c.R[6]];
  [n.L[2],n.L[5],n.L[8]] = [c.D[0],c.D[1],c.D[2]];
  return n;
}
function moveB(c) {
  const n = cloneCube(c);
  n.B = rotateCW(c.B);
  [n.U[2],n.U[1],n.U[0]] = [c.R[2],c.R[5],c.R[8]];
  [n.L[0],n.L[3],n.L[6]] = [c.U[0],c.U[1],c.U[2]];
  [n.D[6],n.D[7],n.D[8]] = [c.L[0],c.L[3],c.L[6]];
  [n.R[8],n.R[5],n.R[2]] = [c.D[6],c.D[7],c.D[8]];
  return n;
}
function moveL(c) {
  const n = cloneCube(c);
  n.L = rotateCW(c.L);
  [n.U[0],n.U[3],n.U[6]] = [c.B[8],c.B[5],c.B[2]];
  [n.F[0],n.F[3],n.F[6]] = [c.U[0],c.U[3],c.U[6]];
  [n.D[0],n.D[3],n.D[6]] = [c.F[0],c.F[3],c.F[6]];
  [n.B[2],n.B[5],n.B[8]] = [c.D[6],c.D[3],c.D[0]];
  return n;
}
function moveR(c) {
  const n = cloneCube(c);
  n.R = rotateCW(c.R);
  [n.U[2],n.U[5],n.U[8]] = [c.F[2],c.F[5],c.F[8]];
  [n.B[0],n.B[3],n.B[6]] = [c.U[8],c.U[5],c.U[2]];
  [n.D[2],n.D[5],n.D[8]] = [c.B[6],c.B[3],c.B[0]];
  [n.F[2],n.F[5],n.F[8]] = [c.D[2],c.D[5],c.D[8]];
  return n;
}

export function applyMove(cube, move) {
  const c = cloneCube(cube);
  switch (move) {
    case 'U':  return moveU(c);
    case "U'": return moveU(moveU(moveU(c)));
    case 'U2': return moveU(moveU(c));
    case 'D':  return moveD(c);
    case "D'": return moveD(moveD(moveD(c)));
    case 'D2': return moveD(moveD(c));
    case 'F':  return moveF(c);
    case "F'": return moveF(moveF(moveF(c)));
    case 'F2': return moveF(moveF(c));
    case 'B':  return moveB(c);
    case "B'": return moveB(moveB(moveB(c)));
    case 'B2': return moveB(moveB(c));
    case 'L':  return moveL(c);
    case "L'": return moveL(moveL(moveL(c)));
    case 'L2': return moveL(moveL(c));
    case 'R':  return moveR(c);
    case "R'": return moveR(moveR(moveR(c)));
    case 'R2': return moveR(moveR(c));
    default: return c;
  }
}

export function scrambleCube(cube, numMoves = 20) {
  const moves = ['U',"U'",'U2','D',"D'",'D2','F',"F'",'F2','B',"B'",'B2','L',"L'",'L2','R',"R'",'R2'];
  let c = cloneCube(cube);
  const applied = [];
  let last = '';
  for (let i = 0; i < numMoves; i++) {
    // avoid immediately repeating same face
    let move;
    do { move = moves[Math.floor(Math.random() * moves.length)]; }
    while (move[0] === last[0]);
    last = move;
    c = applyMove(c, move);
    applied.push(move);
  }
  return { cube: c, moves: applied };
}

export function isSolved(cube) {
  return Object.keys(cube).every(face =>
    cube[face].every((sid, i) => sid === `${face}:${i}`)
  );
}

export function solveMoves(scrambleMoveList) {
  const inv = {
    'U':"U'","U'":'U','U2':'U2',
    'D':"D'","D'":'D','D2':'D2',
    'F':"F'","F'":'F','F2':'F2',
    'B':"B'","B'":'B','B2':'B2',
    'L':"L'","L'":'L','L2':'L2',
    'R':"R'","R'":'R','R2':'R2',
  };
  return [...scrambleMoveList].reverse().map(m => inv[m]);
}

// ── face-index → (cx,cy,cz) for a cubie on that face ─────────────────────────
// Inverse of getStickerIndex — used by the renderer to know which cubie
// to attach a given tile to.
export function faceIndexToPosition(face, idx) {
  const row = Math.floor(idx / 3); // 0 1 2  (top→bottom when looking at face)
  const col = idx % 3;             // 0 1 2  (left→right when looking at face)
  switch (face) {
    case 'F': return [col - 1, 1 - row,  1];
    case 'B': return [1 - col, 1 - row, -1];
    case 'U': return [col - 1,  1, 1 - row];
    case 'D': return [col - 1, -1, row - 1];
    case 'L': return [-1, 1 - row, col - 1];
    case 'R': return [ 1, 1 - row, 1 - col];
    default:  return [0, 0, 0];
  }
}

// Legacy color map (for non-image faces)
export const FACE_COLOR_HEX = {
  U: '#f0f0f0', D: '#ffd700',
  F: '#ee2200', B: '#ff7700',
  L: '#00aa44', R: '#1144ff',
};
