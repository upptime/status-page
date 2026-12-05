export const getStylesheetBase = (path: string, cname?: string) => {
  if (!cname) return path;
  return path.replace(/^https?:/, "");
};
