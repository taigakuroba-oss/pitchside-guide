import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { Club, Player } from "@/lib/football-data";
import { RadarChart } from "@/components/football-visuals";

export function ClubMonogram({
  club,
  large = false,
}: {
  club: Pick<Club, "code" | "nameJa" | "accent">;
  large?: boolean;
}) {
  return (
    <span
      className={large ? "club-monogram club-monogram-large" : "club-monogram"}
      style={{ "--club-accent": club.accent } as React.CSSProperties}
      aria-label={`${club.nameJa}の略号`}
    >
      {club.code}
    </span>
  );
}

export function PlayerRow({
  player,
  club,
  featured = false,
}: {
  player: Player;
  club: Club;
  featured?: boolean;
}) {
  return (
    <Link href={`/players/${player.slug}`} className={featured ? "player-row player-row-featured" : "player-row"}>
      <span className="shirt-number">{player.number ?? "—"}</span>
      <span className="player-row-name">
        <strong>{player.nameJa}</strong>
        <small>{player.nameEn}</small>
      </span>
      <span className="player-row-role">
        <b>{player.role}</b>
        {featured && <small>{player.summary}</small>}
      </span>
      <RadarChart metrics={player.metrics} compact accent={club.accent} />
      <span className="player-row-club">
        <ClubMonogram club={club} />
        <span>{club.nameJa}</span>
      </span>
      <ChevronRight aria-hidden="true" size={20} />
    </Link>
  );
}

export function SectionHeading({
  title,
  lead,
  href,
  linkLabel,
}: {
  title: string;
  lead?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
      {href && (
        <Link href={href}>
          {linkLabel ?? "すべて見る"} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function PositionLabel({ position }: { position: Player["position"] }) {
  return <span className={`position-label position-${position.toLowerCase()}`}>{position}</span>;
}
