export interface DataProvider<T> {
  getAll(): Promise<T[]>;
  getBySlug(slug: string): Promise<T | null>;
  getByPlayer(slug: string, player: string): Promise<T | null>;
}

export function createStaticProvider<T extends { slug: string }>(
  data: Record<string, { default: T; [player: string]: Partial<T> }>
): DataProvider<T> {
  return {
    async getAll() {
      return Object.values(data).map((entry) => entry.default);
    },

    async getBySlug(slug) {
      return data[slug]?.default ?? null;
    },

    async getByPlayer(slug, player) {
      const entry = data[slug];
      if (!entry) return null;
      if (player === "default" || !entry[player]) return entry.default;
      return { ...entry.default, ...entry[player] } as T;
    },
  };
}
