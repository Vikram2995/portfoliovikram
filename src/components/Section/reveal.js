/** Motion props: rise into place the first time the element is scrolled into view. */
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: "2rem" },
  whileInView: { opacity: 1, y: "0rem" },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});
