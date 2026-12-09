const LOCAL_HOST_URL_REGEX = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i;

export const getApiBaseUrl = (): string => {
    return import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
};

export const getChatbotApiBaseUrl = (): string => {
    const configured = (
        import.meta.env.VITE_CHATBOT_API_URL ||
        import.meta.env.VITE_CHATBOT_API_BASE_URL ||
        ""
    ).trim();

    // Never allow localhost/127.0.0.1 in production builds; fall back to a relative path behind reverse proxy.
    if (import.meta.env.PROD && LOCAL_HOST_URL_REGEX.test(configured)) {
        return "";
    }

    return configured;
};

export const buildUrl = (base: string, endpoint: string): string => {
    const trimmedBase = (base || "").trim();
    const baseUrl = trimmedBase.endsWith('/') ? trimmedBase.slice(0, -1) : trimmedBase;
    const endpointUrl = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    return `${baseUrl}${endpointUrl}`;
};

export const API_BASE = getApiBaseUrl();
export const CHATBOT_API_BASE = getChatbotApiBaseUrl();