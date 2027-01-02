// Animasi dumbbell, foam roller, tinju, kickboxing, tai chi, barre dan tangga ketangkasan.
// db: dumbbell. 1 tangan dekat, 2 satu dumbbell dua tangan, 3 satu setiap tangan. roller: kedudukan x penggolek.
import { GERAK, POSE } from './gerak.js';
const { P, S, F, dua, geser, cermin, st, sq, hg, lj, lompat, sb, kd, fr, kembar, LEPAS, BAHU, ATAS, KK, JL, UNDUR, TUMIT, LARI, ELAKKAN } = POSE;

const SISI = [[126, 108], [116, 108]], pinjam = (id, db) => { const { kb, ...x } = GERAK[id]; return { ...x, db }; };
// Kedudukan sedia tinju: sisi dan depan
const JAGA = [[142, 70], [138, 74]], KAKI2 = [[138, 168], [104, 166]], tj = (t, y = 4) => st(t, KAKI2, y), JAGAD = [[110, 68], [130, 68]], tjd = (a, b) => fr(a, b, 14, 5);
const TENDANG = GERAK['b-tendang-depan-silat'].pose;
const GOLEK = (p, x, n = 9) => ({ ...S(3600, geser(p, -n), geser(p, n)), roller: x });
const condongLatih = t => P([150, 62], [139, 77], [118, 112], t, [[118, 168], [122, 158]]);
const DIND = [[160, 92], [158, 92]];

export const GERAK2 = {
  /* Dumbbell */
  'd-dumbbell-goblet-squat': pinjam('k-goblet-squat', 2),
  'd-dumbbell-squat': { ...S(2600, st(SISI), sq([[122, 140], [112, 140]])), db: 3 },
  'd-dumbbell-romanian-deadlift': { ...S(2800, st(SISI), hg(dua(142, 130))), db: 3 },
  'd-dumbbell-reverse-lunge': { ...S(2800, UNDUR[0], lj([[142, 130], [130, 130]])), db: 3 },
  'd-dumbbell-split-squat': { ...S(2600, lj([[142, 110], [130, 110]], -20), lj([[142, 130], [130, 130]])), db: 3 },
  'd-dumbbell-glute-bridge': { ...pinjam('k-glute-bridge', 2) },
  'd-dumbbell-calf-raise': { ...S(2000, ...TUMIT), db: 3 },
  'd-dumbbell-floor-press': { ...S(2400, sb([[90, 146], [84, 144]]), sb([[76, 120], [70, 120]])), db: 3 },
  'd-dumbbell-pullover': pinjam('k-pullover', 2),
  'd-dumbbell-row-dua-tangan': { ...S(2200, hg(dua(142, 130)), hg(dua(122, 110))), db: 3 },
  'd-dumbbell-row-satu-tangan': pinjam('k-one-arm-row', 1),
  'd-dumbbell-renegade-row': pinjam('k-renegade-row', 3),
  'd-dumbbell-shoulder-press': { ...F(2600, kembar(30, 62, 10), kembar(16, 25, 10)), db: 3 },
  'd-dumbbell-lateral-raise': { ...F(2400, kembar(20, 108, 10), kembar(52, 72, 10)), db: 3 },
  'd-dumbbell-front-raise': { ...S(2400, st(SISI), st([[164, 74], [160, 74]])), db: 3 },
  'd-dumbbell-bicep-curl': { ...S(2200, st(SISI), st([[142, 74], [136, 74]])), db: 3 },
  'd-dumbbell-hammer-curl': { ...F(2200, kembar(22, 108, 10), kembar(22, 74, 10)), db: 3 },
  'd-dumbbell-tricep-atas-kepala': pinjam('k-tricep-extension', 2),
  'd-dumbbell-tricep-kickback': { ...S(2200, hg([[134, 112], [128, 112]]), hg([[108, 82], [102, 82]])), db: 3 },
  'd-dumbbell-thruster': { ...S(2600, sq([[134, 92], [128, 92]]), st(ATAS), st(BAHU)), db: 3 },
  'd-dumbbell-farmer-s-walk': pinjam('k-farmer-s-walk', 3),
  /* Foam roller. Roller tidak bergerak, badan yang bergerak. */
  'f-golek-belakang-atas': GOLEK(P([64, 128], [80, 139], [114, 152], [[92, 130], [90, 128]], [[156, 168], [152, 168]]), 88, 7),
  'f-golek-punggung': GOLEK(P([88, 88], [92, 106], [106, 144], dua(70, 168), [[148, 168], [136, 168]]), 108, 7),
  'f-golek-peha-belakang': GOLEK(P([76, 102], [82, 120], [102, 150], dua(64, 168), dua(162, 152), [[4, -9], [4, -9]]), 130),
  'f-golek-betis': GOLEK(P([72, 104], [78, 122], [98, 154], dua(60, 168), dua(158, 148), [[4, -9], [4, -9]]), 146, 8),
  'f-golek-peha-depan': GOLEK(P([166, 130], [148, 138], [108, 146], [[172, 168], [170, 168]], [[49, 156], [47, 156]], [[-8, 3], [-8, 3]]), 86),
  'f-golek-sisi-peha': GOLEK(P([158, 124], [142, 134], [104, 148], [[156, 168], [142, 168]], [[46, 160], [44, 158]], [[6, 7], [6, 7]]), 82),
  'f-golek-bawah-ketiak': GOLEK(P([62, 138], [80, 146], [118, 160], [[38, 152], [36, 150]], [[160, 168], [150, 168]]), 92, 6),
  /* Tinju bayang */
  'g-jab': S(1300, tj(JAGA), tj([[166, 68], [138, 74]])),
  'g-jab-cross': S(1900, tj(JAGA), tj([[166, 68], [138, 74]]), tj(JAGA), tj([[142, 70], [166, 72]])),
  'g-hook': F(2000, tjd(...JAGAD), tjd([128, 62], [132, 70]), tjd(...JAGAD), tjd([108, 70], [112, 62])),
  'g-uppercut': S(2200, tj([[142, 70], [134, 104]], 10), tj([[142, 70], [150, 54]], 2), tj([[138, 104], [138, 74]], 10), tj([[152, 54], [138, 74]], 2)),
  'g-slip': F(2200, { ...ELAKKAN, t: [[142, 92], [156, 92]] }, tjd(...JAGAD), cermin({ ...ELAKKAN, t: [[142, 92], [156, 92]] }), tjd(...JAGAD)),
  'g-squat-dan-tumbuk': S(2600, sq([[136, 84], [132, 88]]), st(JAGA), st([[162, 68], [138, 74]]), st([[142, 70], [162, 72]])),
  'g-jab-cross-hook': S(2800, tj(JAGA), tj([[166, 68], [138, 74]]), tj([[142, 70], [166, 72]]), tj(JAGA), tj([[156, 58], [138, 74]], 2), tj(JAGA)),
  /* Kickboxing */
  'g-jab-cross-tendang': S(3200, tj(JAGA), tj([[166, 68], [138, 74]]), tj([[142, 70], [166, 72]]), TENDANG[1], TENDANG[2], TENDANG[1]),
  'g-tendang-belakang': S(2400, st(JAGA), P([136, 54], [129, 71], [118, 112], [[148, 84], [144, 88]], [[118, 168], [124, 142]], [[10, 3], [-4, 9]]), P([154, 76], [140, 88], [116, 112], [[158, 104], [152, 106]], [[118, 168], [60, 104]], [[10, 3], [-4, 8]]), P([136, 54], [129, 71], [118, 112], [[148, 84], [144, 88]], [[118, 168], [124, 142]], [[10, 3], [-4, 9]])),
  'g-lutut-dan-tumbuk': S(2600, tj(JAGA), tj([[142, 70], [166, 72]]), st([[130, 104], [126, 104]], [[118, 168], [138, 142]], 0, [[10, 3], [12, -4]]), tj(JAGA)),
  /* Tai chi: perlahan */
  'g-tai-chi-pembukaan': S(8000, st(LEPAS), st([[158, 76], [156, 76]]), P([126, 58], [122, 76], [112, 117], [[148, 108], [146, 108]], KK)),
  'g-tai-chi-tolak-tapak': S(7000, geser(kd([[146, 90], [142, 92]], -4), -10), kd([[168, 80], [164, 82]])),
  'g-tai-chi-tangan-awan': F(8000, geser(fr([84, 74], [110, 104], 26, 12), -8), fr([108, 72], [132, 100], 26, 12), geser(fr([130, 104], [156, 74], 26, 12), 8), fr([108, 100], [132, 72], 26, 12)),
  'g-tai-chi-belai-kuda-liar': S(7000, geser(kd([[142, 84], [136, 108]], -4), -10), kd([[164, 72], [112, 116]])),
  'g-tai-chi-ayam-emas': S(7000, st([[130, 106], [116, 108]], KK, 4), st([[116, 110], [142, 64]], [[118, 168], [138, 146]], 0, [[10, 3], [8, 4]])),
  'g-tai-chi-peluk-pokok': S(6000, P([124, 56], [121, 74], [114, 115], [[150, 88], [148, 90]], KK), P([124, 55], [121, 73], [114, 114], [[150, 86], [148, 88]], KK)),
  /* Barre */
  'g-barre-plie': F(2800, fr([78, 84], [162, 84], 26, 2), fr([78, 92], [162, 92], 28, 24)),
  'g-barre-plie-pulse': F(1300, fr([78, 92], [162, 92], 28, 24), fr([78, 88], [162, 88], 28, 17)),
  'g-barre-releve': { ...S(2000, st(DIND), st([[160, 84], [158, 84]], [[122, 158], [118, 158]], -10, JL)), dinding: 168 },
  'g-barre-angkat-belakang': { ...S(2200, condongLatih([[164, 94], [162, 94]]), P([150, 64], [139, 79], [118, 113], [[164, 94], [162, 94]], [[118, 168], [68, 138]], [[10, 3], [-6, 7]])), dinding: 172 },
  'g-barre-angkat-sisi': F(2200, fr([104, 104], [136, 104], 8), fr([104, 104], [136, 104], 8, 0, [[114, 168], [170, 148]])),
  'g-barre-passe': F(2600, fr([78, 80], [162, 80], 8), fr([112, 26], [128, 26], 6, 0, [[116, 168], [126, 140]])),
  'g-barre-plie-tahan-tumit': F(3000, fr([78, 90], [162, 90], 28, 20, [[92, 162], [148, 162]]), fr([78, 89], [162, 89], 28, 18, [[92, 162], [148, 162]])),
  /* Tangga ketangkasan */
  'g-ladder-satu-kaki': { ...S(900, ...LARI) },
  'g-ladder-dua-kaki': S(900, ...LARI.map(p => geser(p, 0, 0))),
  'g-ladder-masuk-keluar': F(1600, kembar(16, 92, 6, 10), fr([100, 92], [140, 92], 18, 10, [[100, 164], [126, 168]]), kembar(20, 92, 26, 14), fr([100, 92], [140, 92], 18, 10, [[100, 164], [126, 168]])),
  'g-ladder-icky-shuffle': F(1800, geser(kembar(14, 92, 8, 10), -24), fr([100, 92], [136, 92], 10, 8, [[104, 168], [136, 158]]), geser(kembar(14, 92, 8, 10), 24), fr([104, 92], [140, 92], 10, 8, [[104, 158], [136, 168]])),
  'g-ladder-lompat-dua-kaki': S(900, st([[138, 92], [134, 92]], KK, 7), lompat([[146, 92], [142, 92]], undefined, -10)),
  'g-ladder-lompat-sebelah-kaki': S(900, st([[140, 90], [112, 96]], [[104, 142], [118, 168]], 7), lompat([[146, 90], [112, 92]], [[104, 128], [118, 156]], -8))
};
