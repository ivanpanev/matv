const VPS_IP = "164.138.221.244";

export function getBackendUrl(): string {
  if (typeof window === "undefined") {
    return process.env.MEDUSA_BACKEND_URL || "http://localhost:9000";
  }

  const hostname = window.location.hostname;

  if (hostname === VPS_IP || hostname === "motoatv.bg" || hostname === "www.motoatv.bg") {
    return `http://${hostname}`;
  }

  return "http://localhost:9000";
}

export function getMinioUrl(): string {
  if (typeof window === "undefined") {
    return process.env.NEXT_PUBLIC_MINIO_URL || "http://localhost:9100";
  }

  const hostname = window.location.hostname;

  if (hostname === VPS_IP || hostname === "motoatv.bg" || hostname === "www.motoatv.bg") {
    return `http://${hostname}/media`;
  }

  return "http://localhost:9100";
}

export function getPublishableKey(): string {
  return process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "pk_9cc7f2f7ec612571f8c905030f46a8c4a5df295604ed6d002feac2b658eacbd1";
}

export function getImageUrl(path: string): string {
  if (typeof window !== "undefined") {
    console.warn("getImageUrl should only be called on the server");
  }

  const minioBaseUrl = process.env.NEXT_PUBLIC_MINIO_URL || "http://localhost:9100";
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  return `${minioBaseUrl}${cleanPath}`;
}
