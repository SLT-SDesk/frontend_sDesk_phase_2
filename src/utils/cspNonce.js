const NONCE_PLACEHOLDER = '__CSP_NONCE__';

/**
 * Reads the per-request CSP nonce injected by the web server into
 * `<meta name="csp-nonce" content="...">`.
 * Returns `undefined` in local dev when no server nonce was injected.
 */
export function getCspNonce() {
  if (typeof document === 'undefined') {
    return undefined;
  }

  const meta = document.querySelector('meta[name="csp-nonce"]');
  const nonce = meta?.getAttribute('content')?.trim();

  if (!nonce || nonce === NONCE_PLACEHOLDER) {
    return undefined;
  }

  return nonce;
}
