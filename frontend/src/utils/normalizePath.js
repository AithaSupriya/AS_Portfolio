export function normalizePath(pathname) {
  return pathname.replace(/%[0-9a-f]{2}/gi, (escape) =>
    String.fromCharCode(Number.parseInt(escape.slice(1), 16))
  ).toLowerCase().replace(/\/+$/, "") || "/";
}
