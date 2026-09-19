// The vulnerable recursive merge, unchanged from the original Bun
// version — see README.md for why the depth cap exists (a real failure
// mode of this exact bug shape, not a nerf of it).
export function merge(target, source, depth = 0) {
  if (depth > 8) return target;
  for (const key in source) {
    if (source[key] !== null && typeof source[key] === "object") {
      if (!target[key]) target[key] = {};
      merge(target[key], source[key], depth + 1);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}
