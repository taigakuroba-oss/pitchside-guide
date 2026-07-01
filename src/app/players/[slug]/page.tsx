import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, Lightbulb } from "lucide-react";
import { notFound } from "next/navigation";
import { RadarChart, RoleMap } from "@/components/football-visuals";
import { ClubMonogram, PlayerRow, PositionLabel, SectionHeading } from "@/components/football-ui";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { DATA_UPDATED_AT, getClub, getPlayer, players } from "@/lib/football-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return players.map((player) => ({ slug: player.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const player = getPlayer((await params).slug);
  if (!player) return {};
  return {
    title: player.nameJa,
    description: `${player.nameJa}はどんな選手？ 得意なプレー、能力レーダー、ピッチ上の役割をやさしく解説します。`,
  };
}

export default async function PlayerDetailPage({ params }: Props) {
  const player = getPlayer((await params).slug);
  if (!player) notFound();
  const club = getClub(player.clubSlug);
  if (!club) notFound();
  const similar = players.filter((item) => item.slug !== player.slug && item.archetype === player.archetype).slice(0, 3);

  return (
    <>
      <SiteHeader active="players" />
      <main>
        <section className="player-hero shell" style={{ "--club-accent": club.accent } as React.CSSProperties}>
          <Link href={`/clubs/${club.slug}`} className="back-link">
            <ArrowLeft size={17} /> {club.nameJa}
          </Link>
          <div className="player-hero-grid">
            <div className="player-number-large">{player.number ?? "—"}</div>
            <div className="player-title">
              <div>
                <PositionLabel position={player.position} />
                <span>{player.nameEn}</span>
              </div>
              <h1>{player.nameJa}</h1>
              <strong>{player.role}</strong>
              <p>{player.summary}</p>
            </div>
            <Link href={`/clubs/${club.slug}`} className="player-club-link">
              <ClubMonogram club={club} large />
              <span>
                <small>CLUB</small>
                {club.nameJa}
              </span>
              <ArrowRight size={18} />
            </Link>
          </div>
          <small className="updated-label">2026-27シーズン / 更新 {DATA_UPDATED_AT}</small>
        </section>

        <section className="player-profile-band">
          <div className="shell player-profile-grid">
            <div>
              <SectionHeading title="特徴を5角形で見る" lead="数字の大きさは公式ランキングではなく、役割を理解するための編集部評価です。" />
              <RadarChart metrics={player.metrics} accent={club.accent} />
            </div>
            <div>
              <SectionHeading title="ピッチ上の役割" lead="ボールを持っていない時間の動きも、選手らしさの大切な一部です。" />
              <RoleMap archetype={player.archetype} />
            </div>
          </div>
        </section>

        <section className="shell ruled-section player-notes">
          <div className="note-column">
            <header>
              <Lightbulb size={22} aria-hidden="true" />
              <h2>この選手の強み</h2>
            </header>
            <ol>
              {player.strengths.map((strength, index) => (
                <li key={strength}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{strength}</strong>
                    <p>{player.role}として、味方が前向きにプレーする時間と場所をつくります。</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="note-column">
            <header>
              <Eye size={22} aria-hidden="true" />
              <h2>試合でここを見る</h2>
            </header>
            <ol>
              {player.watchFor.map((point, index) => (
                <li key={point}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{point}</strong>
                    <p>ボールに触る直前と直後まで追うと、プレーの狙いが見えやすくなります。</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {similar.length > 0 && (
          <section className="shell ruled-section">
            <SectionHeading title="似た役割の選手" lead={`同じ「${player.role}」でも、クラブによって求められる動きは少しずつ変わります。`} />
            <div className="player-results">
              {similar.map((item) => {
                const itemClub = getClub(item.clubSlug);
                return itemClub ? <PlayerRow key={item.slug} player={item} club={itemClub} /> : null;
              })}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
