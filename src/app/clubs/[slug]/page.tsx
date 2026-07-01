import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { TacticalPitch } from "@/components/football-visuals";
import { ClubMonogram, PlayerRow, PositionLabel, SectionHeading } from "@/components/football-ui";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { clubs, DATA_UPDATED_AT, getClub, type Position } from "@/lib/football-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return clubs.map((club) => ({ slug: club.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const club = getClub((await params).slug);
  if (!club) return {};
  return {
    title: club.nameJa,
    description: `${club.nameJa}の戦い方と主力選手を、ことばと図で紹介します。`,
  };
}

export default async function ClubDetailPage({ params }: Props) {
  const club = getClub((await params).slug);
  if (!club) notFound();

  const grouped = club.players.reduce(
    (result, player) => {
      result[player.position].push(player);
      return result;
    },
    { GK: [], DF: [], MF: [], FW: [] } as Record<Position, typeof club.players>,
  );

  return (
    <>
      <SiteHeader active="clubs" />
      <main>
        <section className="club-hero shell" style={{ "--club-accent": club.accent } as React.CSSProperties}>
          <Link href="/clubs" className="back-link">
            <ArrowLeft size={17} /> 20クラブ
          </Link>
          <div className="club-hero-grid">
            <ClubMonogram club={club} large />
            <div>
              <p>{club.nameEn}</p>
              <h1>{club.nameJa}</h1>
              <strong>{club.identity}</strong>
            </div>
            <div className="club-facts">
              <span>
                <small>SEASON</small>
                2026-27
              </span>
              <span>
                <small>HOME</small>
                {club.venue}
              </span>
              <span>
                <small>BASE SHAPE</small>
                {club.formation}
              </span>
            </div>
          </div>
          <p className="club-summary">{club.summary}</p>
          <small className="updated-label">更新 {DATA_UPDATED_AT}</small>
        </section>

        <section className="club-tactics">
          <div className="shell">
            <SectionHeading title="このチームの見どころ" lead="ボールだけでなく、ボールの周りで動く選手にも注目してみましょう。" />
            <div className="club-tactics-grid">
              <TacticalPitch />
              <ol className="watch-points">
                {club.watchPoints.map((point, index) => (
                  <li key={point}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{point}</strong>
                    <p>
                      ボールが動く前後の立ち位置を見ると、{club.nameJa}が何を狙っているかが見えやすくなります。
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="shell ruled-section">
          <SectionHeading title="主力選手" lead="ポジションごとに、試合の中で担う役割を紹介します。" href="/players" linkLabel="全選手を見る" />
          <div className="squad-groups">
            {(["GK", "DF", "MF", "FW"] as Position[]).map(
              (position) =>
                grouped[position].length > 0 && (
                  <section key={position} className="squad-group">
                    <header>
                      <PositionLabel position={position} />
                      <span>{grouped[position].length} players</span>
                    </header>
                    {grouped[position].map((player) => (
                      <PlayerRow key={player.slug} player={player} club={club} />
                    ))}
                  </section>
                ),
            )}
          </div>
        </section>

        <section className="shell next-guide">
          <div>
            <p>次は、ひとりの動きを追ってみる</p>
            <h2>{club.players.find((player) => player.position === "MF")?.nameJa ?? club.players[0].nameJa}</h2>
          </div>
          <Link href={`/players/${club.players.find((player) => player.position === "MF")?.slug ?? club.players[0].slug}`}>
            選手ガイドへ <ArrowRight size={18} />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
