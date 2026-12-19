// Amanda's line-art illustrations, stored in public/images (transparent PNGs).
const img = (name) => `${import.meta.env.BASE_URL}images/${name}.png`;

export const AMANDA = {
  ribbon: img("ribbon"),
  wave: img("wave"),
  latte: img("latte"),
  flag: img("flag"),
  notebook: img("notebook"),
  globe: img("globe"),
  sitting: img("sitting"),
  peek: img("peek"),
};
