import os from "node:os";
import type { NextConfig } from "next";

function getLanDevOrigins(): string[] {
  const origins = new Set<string>(["10.*.*.*", "192.168.*.*", "172.*.*.*"]);
  try {
    const interfaces = os.networkInterfaces();
    for (const addrs of Object.values(interfaces)) {
      if (!addrs) continue;
      for (const addr of addrs) {
        if (addr.family === "IPv4" && !addr.internal) {
          origins.add(addr.address);
        }
      }
    }
  } catch {
    // Fallback to private LAN wildcard patterns above
  }
  return [...origins];
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  allowedDevOrigins: getLanDevOrigins(),
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
