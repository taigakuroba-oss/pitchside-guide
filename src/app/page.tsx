import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { MiniPitchIcon, TacticalPitch } from "@/components/football-visuals";
import { ClubMonogram, PlayerRow, SectionHeading } from "@/components/football-ui";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getClub, getPlayer } from "@/lib/football-data";

const featuredSlugs = ["bukayo-saka", "erling-haaland", "florian-wirtz"];
const homeClubSlugs = [
  "arsenal",
  "aston-villa",
  "chelsea",
  "liverpool",
  "manchester-city",
  "manchester-united",
  "newcastle-united",
  "tottenham-hotspur",
];

export default function HomePage() {
  const featuredPlayers = featuredSlugs
    .map((slug) => getPlayer(slug))
    .filter((player) => player !== undefined);
  const homeClubs = homeClubSlugs
    .map((slug) => getClub(slug))
    .filter((club) => club !== undefined);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero shell">
          <div className="hero-copy">
            <h1>
              プレミアリーグが、
              <br />
              少し読めるようになる。
            </h1>
            <p>20クラブと主力選手の特徴を、ことばと図でやさしく解説。</p>
            <Link href="/clubs" className="primary-button">
              クラブから見る <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-visual">
            <TacticalPitch />
            <p>動きでわかる、選手の役割</p>
          </div>
        </section>

        <section className="shell ruled-section">
          <SectionHeading
            title="20クラブから探す"
            lead="2026-27シーズンの参加クラブ。略号を選ぶと、チームの特徴と主力選手が見られます。"
            href="/clubs"
          />
          <div className="club-directory-wrap">
            <div className="club-directory">
              {homeClubs.map((club) => (
                <Link key={club.slug} href={`/clubs/${club.slug}`} className="club-directory-row">
                  <ClubMonogram club={club} />
                  <span>{club.nameJa}</span>
                  <small>{club.nameEn}</small>
                  <ChevronRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
            <Link href="/clubs" className="club-directory-note">
              <MiniPitchIcon kind="build" />
              <span>
                ほか12クラブを
                <br />
                掲載しています
              </span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="shell ruled-section">
          <SectionHeading
            title="まず知りたい主力選手"
            lead="試合の流れを変える選手を、得意なプレーと一緒に紹介します。"
            href="/players"
          />
          <div className="featured-players">
            {featuredPlayers.map((player, index) => {
              const club = getClub(player.clubSlug);
              if (!club) return null;
              return <PlayerRow key={player.slug} player={player} club={club} featured={index === 0} />;
            })}
          </div>
        </section>

        <section className="shell ruled-section role-browser" id="roles">
          <SectionHeading title="役割から選手を知る" lead="名前を知らなくても、「試合で何をする人か」から探せます。" />
          <div className="role-links">
            <Link href="/players?role=finisher">
              <MiniPitchIcon kind="score" />
              <span>ゴールを決める</span>
              <ChevronRight size={18} />
            </Link>
            <Link href="/players?role=creator">
              <MiniPitchIcon kind="create" />
              <span>違いをつくる</span>
              <ChevronRight size={18} />
            </Link>
            <Link href="/players?role=controller">
              <MiniPitchIcon kind="build" />
              <span>試合を組み立てる</span>
              <ChevronRight size={18} />
            </Link>
            <Link href="/players?role=anchor">
              <MiniPitchIcon kind="win" />
              <span>ボールを奪う</span>
              <ChevronRight size={18} />
            </Link>
            <Link href="/players?role=keeper">
              <MiniPitchIcon kind="save" />
              <span>ゴールを守る</span>
              <ChevronRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
