// Shared site-wide constants so links live in one place.
const base = import.meta.env.BASE_URL || "/";
const withSlash = base.endsWith("/") ? base : `${base}/`;

export const asset = (file) => `${withSlash}${file}`;
export const RESUME_URL = asset("SparshResume.pdf");
export const PHOTO_URL = asset("avatar.webp");

export const EMAIL = "sparshsharma1409@gmail.com";
export const LINKS = {
  github: "https://github.com/Mrshelby0",
  linkedin: "https://www.linkedin.com/in/sparsh-sharma-2805bb291/",
  hackerrank: "https://www.hackerrank.com/profile/sparshsharma1409",
  medium: "https://medium.com/@sparshsharma1409",
};
export const PORTRAIT_URL = asset("portrait.webp");
