import path from "path";
import type { NextConfig } from "next";

const monorepoRoot = path.join(__dirname, "../..");

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui", "@repo/shared"],
  turbopack: {
    root: monorepoRoot,
  },
  experimental: {
    serverActions: {
      allowedOrigins: ["localhost:3000", "127.0.0.1:3000"],
    },
  },
  async rewrites() {
    const pokemonUrl = process.env.POKEMON_ZONE_URL ?? "http://localhost:3001";
    const berriesUrl = process.env.BERRIES_ZONE_URL ?? "http://localhost:3002";
    return [
      { source: "/pokemon", destination: `${pokemonUrl}/pokemon` },
      { source: "/pokemon/:path*", destination: `${pokemonUrl}/pokemon/:path*` },
      { source: "/pokemon-static/:path*", destination: `${pokemonUrl}/pokemon-static/:path*` },
      { source: "/berries", destination: `${berriesUrl}/berries` },
      { source: "/berries/:path*", destination: `${berriesUrl}/berries/:path*` },
      { source: "/berries-static/:path*", destination: `${berriesUrl}/berries-static/:path*` },
    ];
  },
};

export default nextConfig;
