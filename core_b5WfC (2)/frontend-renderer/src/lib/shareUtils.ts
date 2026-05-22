import { StoreSchema } from '../types';

/**
 * Encodes a store schema into a URL-safe Base64 string.
 * Supports Chinese/unicode characters seamlessly.
 */
export function encodeSchema(schema: StoreSchema): string {
  try {
    const json = JSON.stringify(schema);
    const encoder = new TextEncoder();
    const data = encoder.encode(json);
    let binary = '';
    const bytes = new Uint8Array(data);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = btoa(binary);
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch (e) {
    console.error("Failed to encode schema for sharing:", e);
    return '';
  }
}

/**
 * Decodes a URL-safe Base64 string back into a SToreSchema object.
 */
export function decodeSchema(encoded: string): StoreSchema | null {
  if (!encoded) return null;
  try {
    // Restore base64 standard characters
    let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    // Restore padding '='
    while (base64.length % 4) {
      base64 += '=';
    }
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const decoder = new TextDecoder('utf-8');
    const json = decoder.decode(bytes);
    const parsed = JSON.parse(json);
    if (parsed && typeof parsed === 'object' && parsed.shopName) {
      return parsed as StoreSchema;
    }
    return null;
  } catch (e) {
    console.error("Failed to decode shared schema from URL parameters:", e);
    return null;
  }
}

/**
 * Generates sharing URLs for a given schema.
 */
export interface ShareLinks {
  editUrl: string;       // Opens in AI editor workshop mode
  previewUrl: string;    // Opens in full-screen pure storefront mode
}

export function generateShareLinks(schema: StoreSchema): ShareLinks {
  const encoded = encodeSchema(schema);
  if (!encoded) {
    return { editUrl: window.location.href, previewUrl: window.location.href };
  }
  
  const origin = window.location.origin + window.location.pathname;
  return {
    editUrl: `${origin}?share=${encoded}&mode=edit`,
    previewUrl: `${origin}?share=${encoded}&mode=preview`
  };
}
