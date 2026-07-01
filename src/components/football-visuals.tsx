import type { ArchetypeKey, Metric } from "@/lib/football-data";

function polarPoint(index: number, count: number, radius: number, center = 100) {
  const angle = -Math.PI / 2 + (index * Math.PI * 2) / count;
  return `${center + Math.cos(angle) * radius},${center + Math.sin(angle) * radius}`;
}

export function RadarChart({
  metrics,
  compact = false,
  accent = "#2E7D57",
}: {
  metrics: Metric[];
  compact?: boolean;
  accent?: string;
}) {
  const count = metrics.length;
  const rings = [20, 40, 60, 80].map((value) =>
    Array.from({ length: count }, (_, index) => polarPoint(index, count, value)).join(" "),
  );
  const values = metrics
    .map((metric, index) => polarPoint(index, count, metric.value * 0.8))
    .join(" ");

  return (
    <figure className={compact ? "radar radar-compact" : "radar"}>
      <svg viewBox="0 0 200 200" role="img" aria-label="選手の特徴を示す5角形チャート">
        {rings.map((points) => (
          <polygon key={points} points={points} className="radar-ring" />
        ))}
        {metrics.map((metric, index) => (
          <line
            key={metric.label}
            x1="100"
            y1="100"
            x2={polarPoint(index, count, 80).split(",")[0]}
            y2={polarPoint(index, count, 80).split(",")[1]}
            className="radar-axis"
          />
        ))}
        <polygon points={values} fill={accent} fillOpacity=".19" stroke={accent} strokeWidth="3" />
        {metrics.map((metric, index) => {
          const [cx, cy] = polarPoint(index, count, metric.value * 0.8).split(",");
          return <circle key={metric.label} cx={cx} cy={cy} r="3.2" fill={accent} />;
        })}
      </svg>
      {!compact && (
        <figcaption className="radar-labels">
          {metrics.map((metric) => (
            <span key={metric.label}>
              {metric.label}
              <strong>{metric.value}</strong>
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}

export function TacticalPitch({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={compact ? "pitch pitch-compact" : "pitch"}>
      <svg viewBox="0 0 620 300" role="img" aria-label="選手の動きを表すサッカーコート図">
        <defs>
          <marker
            id={compact ? "pitch-arrow-small" : "pitch-arrow"}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        <g className="pitch-lines">
          <rect x="8" y="8" width="604" height="284" rx="4" />
          <line x1="310" y1="8" x2="310" y2="292" />
          <circle cx="310" cy="150" r="48" />
          <circle cx="310" cy="150" r="3" />
          <rect x="8" y="86" width="82" height="128" />
          <rect x="530" y="86" width="82" height="128" />
          <rect x="8" y="116" width="32" height="68" />
          <rect x="580" y="116" width="32" height="68" />
        </g>
        <g className="pitch-moves" markerEnd={`url(#${compact ? "pitch-arrow-small" : "pitch-arrow"})`}>
          <path d="M 300 210 Q 385 230 458 102" />
          <path d="M 358 150 L 452 150" />
          <path d="M 478 92 L 360 92" />
        </g>
        <g className="pitch-players">
          <g transform="translate(298 212)">
            <circle r="22" />
            <text y="7">11</text>
          </g>
          <g transform="translate(354 150)">
            <circle r="22" />
            <text y="7">10</text>
          </g>
          <g transform="translate(480 90)">
            <circle r="22" />
            <text y="7">7</text>
          </g>
        </g>
      </svg>
    </figure>
  );
}

const roleRoutes: Record<ArchetypeKey, { start: [number, number]; end: [number, number]; lane: string }> = {
  keeper: { start: [13, 50], end: [28, 50], lane: "ゴール前を守る" },
  sweeper: { start: [13, 50], end: [35, 40], lane: "背後を守って配球" },
  stopper: { start: [30, 50], end: [42, 50], lane: "相手FWへ前進" },
  builder: { start: [28, 62], end: [52, 50], lane: "中盤へ運ぶ" },
  fullback: { start: [32, 82], end: [78, 82], lane: "外側を上下する" },
  anchor: { start: [46, 50], end: [58, 50], lane: "中央を守る" },
  runner: { start: [44, 60], end: [76, 45], lane: "攻守を往復する" },
  controller: { start: [48, 50], end: [67, 50], lane: "中央で配球する" },
  creator: { start: [62, 50], end: [82, 44], lane: "ゴール前へ届ける" },
  winger: { start: [55, 82], end: [90, 76], lane: "外側を突破する" },
  inside: { start: [62, 82], end: [88, 56], lane: "内側へ切り込む" },
  target: { start: [82, 50], end: [90, 50], lane: "前線で基準になる" },
  finisher: { start: [76, 50], end: [93, 50], lane: "ゴールへ抜ける" },
  presser: { start: [82, 55], end: [66, 58], lane: "前から追い込む" },
};

export function RoleMap({ archetype }: { archetype: ArchetypeKey }) {
  const route = roleRoutes[archetype];
  const [sx, sy] = route.start;
  const [ex, ey] = route.end;

  return (
    <figure className="role-map">
      <svg viewBox="0 0 680 350" role="img" aria-label={`ピッチ上の役割: ${route.lane}`}>
        <defs>
          <marker id={`role-arrow-${archetype}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" />
          </marker>
        </defs>
        <g className="role-pitch-lines">
          <rect x="15" y="15" width="650" height="320" rx="8" />
          <line x1="340" y1="15" x2="340" y2="335" />
          <circle cx="340" cy="175" r="52" />
          <rect x="15" y="86" width="102" height="178" />
          <rect x="563" y="86" width="102" height="178" />
        </g>
        <path
          d={`M ${sx * 6.5 + 15} ${sy * 3.2 + 15} Q ${(sx + ex) * 3.25 + 15} ${(sy + ey) * 1.6 - 10} ${ex * 6.5 + 15} ${ey * 3.2 + 15}`}
          className="role-route"
          markerEnd={`url(#role-arrow-${archetype})`}
        />
        <circle cx={sx * 6.5 + 15} cy={sy * 3.2 + 15} r="19" className="role-player" />
        <circle cx={ex * 6.5 + 15} cy={ey * 3.2 + 15} r="7" className="role-target" />
      </svg>
      <figcaption>{route.lane}</figcaption>
    </figure>
  );
}

export function MiniPitchIcon({ kind }: { kind: "score" | "create" | "build" | "win" | "save" }) {
  const paths = {
    score: "M20 58 Q48 56 77 32 M68 29 L78 32 L73 42",
    create: "M18 60 L42 36 M34 35 L42 36 L41 45 M48 62 L76 38",
    build: "M20 52 L44 52 L70 34 M62 33 L71 34 L68 43",
    win: "M20 60 Q44 36 72 54 M63 49 L73 54 L66 61",
    save: "M50 68 L50 38 M43 46 L50 37 L57 46",
  };
  return (
    <svg className="mini-pitch-icon" viewBox="0 0 96 80" aria-hidden="true">
      <path d="M8 72V8h80v64M8 30h18v24H8M88 30H70v24h18" />
      <path d={paths[kind]} className="mini-pitch-arrow" />
    </svg>
  );
}
