export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const withBase = (p: string) => {
  if (!p.startsWith("/")) return p;
  return `${basePath}${p}`;
};
