/** @returns {Promise<import("../types/navigation.js").NavigationRedirect>} */
export async function checkNavigation(pathname, signal) {
  const query = new URLSearchParams({ path: pathname });
  const response = await fetch(`/api/navigation?${query}`, { signal: AbortSignal.any([signal, AbortSignal.timeout(1500)]) });
  if (response.status === 204) return null;
  if (!response.ok) throw new Error("Navigation check failed");
  const { redirect } = await response.json();
  if (redirect !== "/admin/login" && redirect !== "/coming-soon") {
    throw new Error("Invalid navigation response");
  }
  return redirect;
}
