// Rubik's Cube State Management
// 6 faces: U(top), D(bottom), F(front), B(back), L(left), R(right)
// Colors: W(white), Y(yellow), R(red), O(orange), G(green), B(blue)

export const COLORS = {
  U: '#ffffff', // white
  D: '#ffd700', // yellow
  F: '#ff2200', // red
  B: '#ff8c00', // orange
  L: '#00aa44', // green
  R: '#0055ff', // blue
};

export const FACE_COLORS = {
  U: 'white',
  D: 'yellow',
  F: 'red',
  B: 'orange',
  L: 'green',
  R: 'blue',
};

// Initialize solved cube state
// Each face is a 3x3 array
export function initCube() {
  return {
    U: Array(9).fill('U'),
    D: Array(9).fill('D'),
    F: Array(9).fill('F'),
    B: Array(9).fill('B'),
    L: Array(9).fill('L'),
    R: Array(9).fill('R'),
  };
}

// Rotate a face 90 degrees clockwise
function rotateFaceCW(face) {
  return [
    face[6], face[3], face[0],
    face[7], face[4], face[1],
    face[8], face[5], face[2],
  ];
}

// Rotate a face 90 degrees counter-clockwise
function rotateFaceCCW(face) {
  return [
    face[2], face[5], face[8],
    face[1], face[4], face[7],
    face[0], face[3], face[6],
  ];
}

function cloneCube(cube) {
  return {
    U: [...cube.U],
    D: [...cube.D],
    F: [...cube.F],
    B: [...cube.B],
    L: [...cube.L],
    R: [...cube.R],
  };
}

// All 18 possible moves
export function applyMove(cube, move) {
  const c = cloneCube(cube);
  switch (move) {
    case 'U': return moveU(c);
    case "U'": return moveU(moveU(moveU(c)));
    case 'U2': return moveU(moveU(c));
    case 'D': return moveD(c);
    case "D'": return moveD(moveD(moveD(c)));
    case 'D2': return moveD(moveD(c));
    case 'F': return moveF(c);
    case "F'": return moveF(moveF(moveF(c)));
    case 'F2': return moveF(moveF(c));
    case 'B': return moveB(c);
    case "B'": return moveB(moveB(moveB(c)));
    case 'B2': return moveB(moveB(c));
    case 'L': return moveL(c);
    case "L'": return moveL(moveL(moveL(c)));
    case 'L2': return moveL(moveL(c));
    case 'R': return moveR(c);
    case "R'": return moveR(moveR(moveR(c)));
    case 'R2': return moveR(moveR(c));
    default: return c;
  }
}

function moveU(c) {
  const n = cloneCube(c);
  n.U = rotateFaceCW(c.U);
  // F top row -> R top row -> B top row -> L top row -> F top row (cycle)
  [n.F[0], n.F[1], n.F[2]] = [c.L[0], c.L[1], c.L[2]];
  [n.L[0], n.L[1], n.L[2]] = [c.B[0], c.B[1], c.B[2]];
  [n.B[0], n.B[1], n.B[2]] = [c.R[0], c.R[1], c.R[2]];
  [n.R[0], n.R[1], n.R[2]] = [c.F[0], c.F[1], c.F[2]];
  return n;
}

function moveD(c) {
  const n = cloneCube(c);
  n.D = rotateFaceCW(c.D);
  [n.F[6], n.F[7], n.F[8]] = [c.R[6], c.R[7], c.R[8]];
  [n.R[6], n.R[7], n.R[8]] = [c.B[6], c.B[7], c.B[8]];
  [n.B[6], n.B[7], n.B[8]] = [c.L[6], c.L[7], c.L[8]];
  [n.L[6], n.L[7], n.L[8]] = [c.F[6], c.F[7], c.F[8]];
  return n;
}

function moveF(c) {
  const n = cloneCube(c);
  n.F = rotateFaceCW(c.F);
  [n.U[6], n.U[7], n.U[8]] = [c.L[8], c.L[5], c.L[2]];
  [n.R[0], n.R[3], n.R[6]] = [c.U[6], c.U[7], c.U[8]];
  [n.D[2], n.D[1], n.D[0]] = [c.R[0], c.R[3], c.R[6]];
  [n.L[2], n.L[5], n.L[8]] = [c.D[0], c.D[1], c.D[2]];
  return n;
}

function moveB(c) {
  const n = cloneCube(c);
  n.B = rotateFaceCW(c.B);
  [n.U[2], n.U[1], n.U[0]] = [c.R[2], c.R[5], c.R[8]];
  [n.L[0], n.L[3], n.L[6]] = [c.U[0], c.U[1], c.U[2]];
  [n.D[6], n.D[7], n.D[8]] = [c.L[0], c.L[3], c.L[6]];
  [n.R[8], n.R[5], n.R[2]] = [c.D[6], c.D[7], c.D[8]];
  return n;
}

function moveL(c) {
  const n = cloneCube(c);
  n.L = rotateFaceCW(c.L);
  [n.U[0], n.U[3], n.U[6]] = [c.B[8], c.B[5], c.B[2]];
  [n.F[0], n.F[3], n.F[6]] = [c.U[0], c.U[3], c.U[6]];
  [n.D[0], n.D[3], n.D[6]] = [c.F[0], c.F[3], c.F[6]];
  [n.B[2], n.B[5], n.B[8]] = [c.D[6], c.D[3], c.D[0]];
  return n;
}

function moveR(c) {
  const n = cloneCube(c);
  n.R = rotateFaceCW(c.R);
  [n.U[2], n.U[5], n.U[8]] = [c.F[2], c.F[5], c.F[8]];
  [n.B[0], n.B[3], n.B[6]] = [c.U[8], c.U[5], c.U[2]];
  [n.D[2], n.D[5], n.D[8]] = [c.B[6], c.B[3], c.B[0]];
  [n.F[2], n.F[5], n.F[8]] = [c.D[2], c.D[5], c.D[8]];
  return n;
}

// Scramble the cube with random moves
export function scrambleCube(cube, numMoves = 20) {
  const moves = ['U', "U'", 'U2', 'D', "D'", 'D2', 'F', "F'", 'F2', 'B', "B'", 'B2', 'L', "L'", 'L2', 'R', "R'", 'R2'];
  let c = cloneCube(cube);
  const applied = [];
  for (let i = 0; i < numMoves; i++) {
    const move = moves[Math.floor(Math.random() * moves.length)];
    c = applyMove(c, move);
    applied.push(move);
  }
  return { cube: c, moves: applied };
}

export function isSolved(cube) {
  return Object.keys(cube).every(face =>
    cube[face].every(cell => cell === face)
  );
}

// Simple solver: apply inverse of scramble moves
export function solveMoves(scrambleMoveList) {
  const inverses = {
    'U': "U'", "U'": 'U', 'U2': 'U2',
    'D': "D'", "D'": 'D', 'D2': 'D2',
    'F': "F'", "F'": 'F', 'F2': 'F2',
    'B': "B'", "B'": 'B', 'B2': 'B2',
    'L': "L'", "L'": 'L', 'L2': 'L2',
    'R': "R'", "R'": 'R', 'R2': 'R2',
  };
  return [...scrambleMoveList].reverse().map(m => inverses[m]);
}
