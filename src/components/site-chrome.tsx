import Link from "next/link";
import { Search } from "lucide-react";
import { DATA_UPDATED_AT } from "@/lib/football-data";

type NavKey = "clubs" | "players" | "roles" | "about";

const navigation: Array<{ key: NavKey; label: string; href: string }> = [
  { key: "clubs", label: "クラブ", href: "/clubs" },
  { key: "players", label: "選手", href: "/players" },
  { key: "roles", label: "役割から探す", href: "/players#roles" },
  { key: "about", label: "このサイトについて", href: "/about" },
];

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="PITCHSIDE GUIDE ホーム">
      <span className="brand-mark" aria-hidden="true">
        <span />
      </span>
      <span>PITCHSIDE GUIDE</span>
    </Link>
  );
}

export function SiteHeader({ active }: { active?: NavKey }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="main-nav" aria-label="メインナビゲーション">
          {navigation.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={active === item.key ? "is-active" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <form className="header-search" action="/players">
          <Search size={17} aria-hidden="true" />
          <label className="sr-only" htmlFor="header-search">
            選手・クラブを検索
          </label>
          <input
            id="header-search"
            name="q"
            type="search"
            placeholder="選手・クラブを検索"
          />
        </form>
        <details className="mobile-menu">
          <summary>メニュー</summary>
          <div className="mobile-menu-panel">
            {navigation.map((item) => (
              <Link key={item.key} href={item.href}>
                {item.label}
              </Link>
            ))}
            <form action="/players">
              <input name="q" type="search" placeholder="選手・クラブを検索" />
              <button type="submit">検索</button>
            </form>
          </div>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Brand />
        <p>
          データ更新: {DATA_UPDATED_AT}
          <br />
          本サイトの解説と能力図は観戦を楽しむための編集ガイドであり、公式評価ではありません。
        </p>
      </div>
    </footer>
  );
}
