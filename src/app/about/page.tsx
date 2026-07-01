import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { DATA_UPDATED_AT, SEASON } from "@/lib/football-data";

export const metadata: Metadata = {
  title: "このサイトについて",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader active="about" />
      <main className="shell page-main">
        <header className="page-intro">
          <p className="page-index">03 / ABOUT</p>
          <h1>観戦中の「いま何がすごい？」に答える</h1>
          <p>
            PITCHSIDE GUIDEは、プレミアリーグを見始めた人のための非公式な観戦ガイドです。
            難しい戦術用語をできるだけ避け、選手の特徴を短いことばと図で伝えます。
          </p>
        </header>

        <div className="about-grid">
          <section>
            <span>01</span>
            <h2>能力値は比較順位ではありません</h2>
            <p>5角形は、その選手が試合で担う役割を読みやすくするための編集部評価です。公式スタッツや能力査定ではありません。</p>
          </section>
          <section>
            <span>02</span>
            <h2>所属は移籍期間中も更新します</h2>
            <p>{SEASON}シーズンの参加20クラブを対象に、{DATA_UPDATED_AT}時点の情報を掲載しています。移籍や背番号変更は順次反映します。</p>
          </section>
          <section>
            <span>03</span>
            <h2>写真と公式ロゴを使わない理由</h2>
            <p>選手の顔ではなく「動き」に注目できるよう、背番号、クラブ略号、レーダー、ピッチ図だけで構成しています。</p>
          </section>
        </div>

        <section className="about-cta">
          <div>
            <h2>まずは好きなクラブから</h2>
            <p>チームの見どころを知ると、選手一人ひとりの動きがつながって見えてきます。</p>
          </div>
          <Link href="/clubs">
            20クラブを見る <ArrowRight size={18} />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
