/** Shared motion tokens — keep timing consistent across the site. */
export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.76, 0, 0.24, 1] as const,
};

export const duration = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
};

export const stagger = 0.06;
