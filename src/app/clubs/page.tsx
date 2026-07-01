import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClubMonogram } from "@/components/football-ui";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { clubs, DATA_UPDATED_AT } from "@/lib/football-data";

export const metadata: Metadata = {
  title: "プレミアリーグ20クラブ",
  description: "2026-27プレミアリーグの20クラブを、戦い方と主力選手から紹介します。",
};

export default function ClubsPage() {
  return (
    <>
      <SiteHeader active="clubs" />
      <main className="shell page-main">
        <header className="page-intro">
          <p className="page-index">01 / CLUBS</p>
          <h1>20クラブの戦い方を知る</h1>
          <p>
            同じ90分でも、ボールを持ちたいチーム、速く前へ出たいチーム、粘り強く守るチームがあります。
            まずは応援しているクラブの「らしさ」から見てみましょう。
          </p>
          <small>2026-27シーズン / 更新 {DATA_UPDATED_AT}</small>
        </header>

        <div className="club-list-page">
          {clubs.map((club, index) => (
            <Link
              key={club.slug}
              href={`/clubs/${club.slug}`}
              className="club-list-item"
              style={{ "--club-accent": club.accent } as React.CSSProperties}
            >
              <span className="list-number">{String(index + 1).padStart(2, "0")}</span>
              <ClubMonogram club={club} large />
              <span className="club-list-name">
                <strong>{club.nameJa}</strong>
                <small>{club.nameEn}</small>
              </span>
              <span className="club-list-identity">
                <b>{club.identity}</b>
                <small>{club.summary}</small>
              </span>
              <span className="club-list-formation">{club.formation}</span>
              <ArrowRight size={22} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
