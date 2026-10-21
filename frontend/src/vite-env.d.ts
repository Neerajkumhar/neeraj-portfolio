/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Deployment origin, e.g. https://example.com. Used for canonical and og:url. */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
