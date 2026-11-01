// Decahedron Ventures site worker (advanced mode). Routed for all paths
// (see _routes.json). Purpose: SPA fallback for the React app at the root.
// Paths with a file extension are real asset attempts (the asset store
// answers, including the deck PDFs); extensionless paths are React Router
// client routes (/deck, /dataroom, /lps, ...) and get the app shell in
// place, fetched via the canonical / URL so no redirect leaks.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const last = url.pathname.split("/").pop() || "";
    if (last.includes(".")) return env.ASSETS.fetch(request);
    const shell = new URL("/", url.origin);
    return env.ASSETS.fetch(new Request(shell.toString(), request));
  }
};
