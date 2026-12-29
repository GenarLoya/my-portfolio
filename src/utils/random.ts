export type Range = [from: number, to: number];

/** The value at `amount` (0 to 1) of the way through the range. */
export const mix = ([from, to]: Range, amount: number) => from + (to - from) * amount;

export const between = (range: Range) => mix(range, Math.random());
