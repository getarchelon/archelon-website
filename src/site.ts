// Everything that names where Archy47 lives. Moving the repos means editing this file.
export const ORG = "archylab";
export const GITHUB = `https://github.com/${ORG}`;
export const REPO = `${GITHUB}/archy47`;
export const ISO_REPO = `${GITHUB}/archy47-iso`;
export const RELEASES = `${ISO_REPO}/releases/latest`;
export const USB_MAKER = `${ISO_REPO}/blob/main/usb-maker/README.md`;
export const INSTALL_CMD = `curl -fsSL https://raw.githubusercontent.com/${ORG}/archy47/main/get.sh | sh`;

// The accent colours archy47-theme ships with (system/usr/local/bin/archy47-theme), after
// the default: the rose the mono-signature wallpaper gives the desktop.
export const THEMES = [
  { id: "signature", name: "Signature", hex: "#ffb3b6" },
  { id: "crimson", name: "Crimson", hex: "#e11d48" },
  { id: "ember", name: "Ember", hex: "#f97316" },
  { id: "amber", name: "Amber", hex: "#f59e0b" },
  { id: "forest", name: "Forest", hex: "#22c55e" },
  { id: "ocean", name: "Ocean", hex: "#0ea5e9" },
  { id: "indigo", name: "Indigo", hex: "#6366f1" },
  { id: "violet", name: "Violet", hex: "#a855f7" },
  { id: "rose", name: "Rose", hex: "#ec4899" },
  { id: "mono", name: "Mono", hex: "#94a3b8" },
];
