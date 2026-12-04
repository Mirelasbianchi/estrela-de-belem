// Os 3 capítulos da jornada: a Anunciação, a Visitação e o Nascimento de Jesus.
// Cada capítulo coloca algumas peças no presépio e acende velas da Coroa do Advento.
export const CHAPTERS = [
  { n: 1, title: 'A Anunciação', place: 'Nazaré', ref: 'Lc 1,26-38', pieces: [1, 3], candles: [0, 1], ready: true },
  { n: 2, title: 'A Visitação', place: 'Montanhas da Judeia', ref: 'Lc 1,39-56', pieces: [2, 4], candles: [2, 3], ready: true },
  { n: 3, title: 'O Nascimento de Jesus', place: 'Belém', ref: 'Lc 2,1-20', pieces: [5, 6, 7], candles: [], christ: true, ready: true },
];
export const LAST = CHAPTERS.length;

// As 7 peças do presépio (o número é o desenho em presepio.js)
export const PIECE_NAMES = { 1: 'O Anjo Gabriel', 2: 'São José', 3: 'Nossa Senhora', 4: 'O Burrinho', 5: 'A Manjedoura', 6: 'O Boi', 7: 'O Menino Jesus' };
export const ALL_PIECES = [1, 2, 3, 4, 5, 6, 7];
export const pieceChapter = p => CHAPTERS.find(c => c.pieces.includes(p)).n;
export const pieceList = c => {
  const names = c.pieces.map((p, i) => (i ? PIECE_NAMES[p].replace(/^(O|A) /, m => m.toLowerCase()) : PIECE_NAMES[p]));
  return names.length > 1 ? names.slice(0, -1).join(', ') + ' e ' + names[names.length - 1] : names[0];
};

// Velas do Advento: 1ª esperança e 2ª paz (Anunciação), 3ª alegria, a rosa, e 4ª amor (Visitação);
// a branca, no centro, é a vela de Cristo (Nascimento).
export const CANDLE_NAMES = ['da esperança', 'da paz', 'da alegria', 'do amor'];
export const litCandles = completed => [0, 1, 2, 3].map(i => CHAPTERS.some(c => c.candles.includes(i) && completed.includes(c.n)));
export const christLit = completed => completed.includes(LAST);
