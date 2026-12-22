// Shared by next.config.ts and scripts/images.mjs: every width next/image may ask for.
export const deviceSizes = [640, 828, 1200, 1920, 2560];
export const imageSizes = [128, 384];
export const widths = [...imageSizes, ...deviceSizes];
