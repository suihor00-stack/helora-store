/** All assets and navigation belong to the Website artifact, never the Design server. */
export const BASE = import.meta.env.BASE_URL;
export const SHOP_PATH = `${BASE}shop`;
export const photo = (name: string) => `${BASE}images/${name}`;
