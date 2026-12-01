// Everything that names where Archelon lives. Moving the repos means editing this file.
export const ORG = "getarchelon";
export const GITHUB = `https://github.com/${ORG}`;
export const REPO = `${GITHUB}/archelon-linux`;
export const ISO_REPO = `${GITHUB}/archelon-iso`;
export const USB_MAKER = `${ISO_REPO}/blob/main/usb-maker/README.md`;
export const INSTALL_CMD = `curl -fsSL https://raw.githubusercontent.com/${ORG}/archelon-linux/main/get.sh | sh`;

// The accent colours archelon-theme ships with (system/usr/local/bin/archelon-theme), the
// stock one (ocean) first.
export const THEMES = [
  { id: "ocean", name: "Ocean", hex: "#0ea5e9" },
  { id: "crimson", name: "Crimson", hex: "#e11d48" },
  { id: "ember", name: "Ember", hex: "#f97316" },
  { id: "amber", name: "Amber", hex: "#f59e0b" },
  { id: "forest", name: "Forest", hex: "#22c55e" },
  { id: "indigo", name: "Indigo", hex: "#6366f1" },
  { id: "violet", name: "Violet", hex: "#a855f7" },
  { id: "rose", name: "Rose", hex: "#ec4899" },
  { id: "mono", name: "Mono", hex: "#94a3b8" },
  { id: "grey", name: "Grey", hex: "#a3a3a3" },
  { id: "white", name: "White", hex: "#f5f5f5" },
];

// The current release, read from GitHub when the site is built (and again in the visitor's
// browser, see index.astro), so a new version shows without editing this file.
// VERSION is only the fallback when GitHub can't be reached at build time.
export const VERSION = "0.1.0";
export type Release = { tag: string; version: string; date: string; url: string };

async function latest(repo: string): Promise<Release | null> {
  try {
    const r = await fetch(`https://api.github.com/repos/${ORG}/${repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "archelon-website" },
    });
    if (!r.ok) return null;
    const j = await r.json();
    const tag = String(j.tag_name);
    // v0.1.0, or v0.1.0-2026.12.07 for an image rebuilt with that week's packages.
    return { tag, version: tag.replace(/^v/, "").replace(/-.*$/, ""), date: j.published_at, url: j.html_url };
  } catch {
    return null;
  }
}

export const RELEASE: Release = (await latest("archelon-linux")) ?? {
  tag: `v${VERSION}`,
  version: VERSION,
  date: "2026-11-29T23:24:38Z",
  url: `${REPO}/releases/tag/v${VERSION}`,
};
// null until the first USB image is published.
export const IMAGE: Release | null = await latest("archelon-iso");

export const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
