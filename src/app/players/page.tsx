import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { PlayerRow, PositionLabel } from "@/components/football-ui";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import {
  archetypes,
  clubs,
  players,
  positions,
  type ArchetypeKey,
  type Position,
} from "@/lib/football-data";

export const metadata: Metadata = {
  title: "プレミアリーグ選手ガイド",
  description: "プレミアリーグの主力選手を、ポジション・役割・クラブから探せます。",
};

type Props = {
  searchParams: Promise<{ q?: string; position?: string; role?: string }>;
};

const roleOptions: Array<{ key: ArchetypeKey; label: string }> = [
  { key: "finisher", label: "ゴールを決める" },
  { key: "creator", label: "違いをつくる" },
  { key: "controller", label: "組み立てる" },
  { key: "anchor", label: "ボールを奪う" },
  { key: "keeper", label: "ゴールを守る" },
];

export default async function PlayersPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = params.q?.trim().toLocaleLowerCase("ja") ?? "";
  const position = positions.some((item) => item.key === params.position)
    ? (params.position as Position)
    : undefined;
  const role = Object.hasOwn(archetypes, params.role ?? "")
    ? (params.role as ArchetypeKey)
    : undefined;

  const filtered = players.filter((player) => {
    const club = clubs.find((item) => item.slug === player.clubSlug);
    const haystack = [player.nameJa, player.nameEn, player.role, club?.nameJa, club?.nameEn]
      .join(" ")
      .toLocaleLowerCase("ja");
    return (!query || haystack.includes(query)) && (!position || player.position === position) && (!role || player.archetype === role);
  });

  return (
    <>
      <SiteHeader active="players" />
      <main className="shell page-main">
        <header className="page-intro player-index-intro">
          <p className="page-index">02 / PLAYERS</p>
          <h1>選手の役割から試合を見る</h1>
          <p>名前、クラブ、ポジション、役割から主力選手を探せます。能力値は順位ではなく、プレースタイルを読むための目安です。</p>
        </header>

        <form className="player-filters" action="/players">
          <label className="filter-search">
            <Search size={19} aria-hidden="true" />
            <span className="sr-only">選手・クラブを検索</span>
            <input name="q" type="search" defaultValue={params.q} placeholder="選手名・クラブ名を入力" />
          </label>
          <div className="filter-row">
            <span>POSITION</span>
            <Link href="/players" className={!position && !role ? "selected" : undefined}>
              ALL
            </Link>
            {positions.map((item) => (
              <Link
                key={item.key}
                href={`/players?position=${item.key}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
                className={position === item.key ? "selected" : undefined}
              >
                {item.key}
              </Link>
            ))}
          </div>
          <div className="filter-row" id="roles">
            <span>ROLE</span>
            {roleOptions.map((item) => (
              <Link
                key={item.key}
                href={`/players?role=${item.key}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
                className={role === item.key ? "selected" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <button type="submit">検索する</button>
        </form>

        <div className="results-header">
          <h2>{filtered.length}人の選手</h2>
          {(position || role || query) && (
            <p>
              {position && <PositionLabel position={position} />}
              {role && <span>{archetypes[role].role}</span>}
              {query && <span>「{params.q}」</span>}
            </p>
          )}
        </div>

        <div className="player-results">
          {filtered.length > 0 ? (
            filtered.map((player) => {
              const club = clubs.find((item) => item.slug === player.clubSlug);
              return club ? <PlayerRow key={player.slug} player={player} club={club} /> : null;
            })
          ) : (
            <div className="empty-results">
              <h2>該当する選手が見つかりませんでした</h2>
              <p>表記を短くするか、ポジションの絞り込みを外してお試しください。</p>
              <Link href="/players">全選手に戻る</Link>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
