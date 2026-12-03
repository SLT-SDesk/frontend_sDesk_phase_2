/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  // Added optional VITE_CHATBOT_API_BASE_URL env declaration after removing hardcoded lab server fallback
  readonly VITE_CHATBOT_API_BASE_URL?: string
  readonly VITE_APP_URL: string
  readonly VITE_MICROSOFT_CLIENT_ID: string
  readonly VITE_MICROSOFT_TENANT_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
