const PHONE = 22.5; // 360px
const DESKTOP = 80; // 1280px

const round = (number) => Number(number.toFixed(4));

/**
 * A size in rem that grows smoothly with the screen: "min" on phones, "max" from desktop up, no jumps between.
 * "from" and "to" are the screen widths, in rem, where it starts and stops growing.
 */
export function fluid(min, max, from = PHONE, to = DESKTOP) {
  const slope = (max - min) / (to - from);
  return `clamp(${Math.min(min, max)}rem, ${round(min - slope * from)}rem + ${round(slope * 100)}vw, ${Math.max(min, max)}rem)`;
}
