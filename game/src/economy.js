// economy.js — the ledger arithmetic. Every gold figure in the game
// is computed here from the same constants, so the tally can never
// disagree with the play: START 1,240 - PORT 180 + PRIZE 1,400
// + CARGO 18x35 + 2x5 = 640 - WAGES 24x10 = 240 -> FINAL 2,860.
export const START_GOLD = 1240;
export const PRIZE_GOLD = 1400;
export const CRATE_PRICE = 35;
export const KEG_SALE = 5;
export const SOLD_KEGS = 2;
export const WAGE_EACH = 10;

export const OFFERS = {
  cacao: { key: '1', name: 'CACAO', gain: '+12 crates', cost: 180, lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'] },
  powder: { key: '2', name: 'POWDER', gain: '+8 kegs', cost: 140, lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'] },
  crew: { key: '3', name: 'CREW', gain: '+6 hands', cost: 200, lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'] },
};

export function tally(s) {
  const portCost = s.picked === 'cacao' ? 180 : s.picked === 'powder' ? 140 : s.picked === 'crew' ? 200 : 0;
  const prize = s.struck ? PRIZE_GOLD : 0;
  const cargo = s.cacao * CRATE_PRICE + SOLD_KEGS * KEG_SALE;
  const wages = s.crew * WAGE_EACH;
  return {
    start: START_GOLD,
    port: portCost,
    prize,
    cargo,
    wages,
    final: START_GOLD - portCost + prize + cargo - wages,
    soldCrates: s.cacao,
    soldKegs: SOLD_KEGS,
  };
}
