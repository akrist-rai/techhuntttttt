export const XOR_KEY = "techcorp-internal-debug-cipher";

export function xor(text, key) {
  return [...text]
    .map((c, i) => c.charCodeAt(0) ^ key.charCodeAt(i % key.length))
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("");
}

export const FLAG = "flag{ssrf_t0_th3_m3tadata_s3rv1ce}";
export const ENCODED_FLAG = xor(FLAG, XOR_KEY);
export const METADATA_IP = "169.254.169.254";

export function isInternal(hostname) {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.startsWith("192.168.") ||
    hostname.startsWith("10.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(hostname) ||
    hostname === METADATA_IP
  );
}
