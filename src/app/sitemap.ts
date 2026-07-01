import type { MetadataRoute } from "next";
import { clubs, players } from "@/lib/football-data";

const BASE_URL = "https://pitchside-guide.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/clubs", "/players", "/about"].map((path) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const clubPages = clubs.map((club) => ({
    url: `${BASE_URL}/clubs/${club.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const playerPages = players.map((player) => ({
    url: `${BASE_URL}/players/${player.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...clubPages, ...playerPages];
}
