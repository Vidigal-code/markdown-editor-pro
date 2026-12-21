export const pickRandom = <T>(items: readonly T[]): T | undefined =>
    items[Math.floor(Math.random() * items.length)];
