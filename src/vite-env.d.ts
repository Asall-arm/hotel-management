/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_ITEM_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
