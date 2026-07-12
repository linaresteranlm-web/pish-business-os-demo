export const enterpriseMotion = {
  duration: {
    instant: 120,
    fast: 180,
    normal: 280,
    slow: 460,
    cinematic: 720,
  },
  easing: {
    standard: "cubic-bezier(.2,.8,.2,1)",
    entrance: "cubic-bezier(.16,1,.3,1)",
    exit: "cubic-bezier(.4,0,1,1)",
    spring: "cubic-bezier(.34,1.56,.64,1)",
  },
  stagger: {
    tight: 45,
    normal: 75,
    relaxed: 110,
  },
} as const;
