/* ============================================================
   ranking.js — ファミ通 週間ゲームソフト販売ランキング
   参照元: https://www.famitsu.com/ranking/game-sales
   ※ このファイルは GitHub Actions により毎週自動更新されます
   ============================================================ */

const weeklyRanking = {
  period:     "2026年11月30日～2026年12月06日",
  source:     "ファミ通",
  sourceUrl:  "https://www.famitsu.com/ranking/game-sales",
  updatedAt:  "2026-12-11",
  items: [
    { rank: 1,  title: "ドラゴンクエストモンスターズ4 枯れ木の国のビアンカ・フローラ", platform: "Switch 2", sales: 156932 },
    { rank: 2,  title: "ドラゴンクエストモンスターズ4 枯れ木の国のビアンカ・フローラ", platform: "Switch", sales: 92907 },
    { rank: 3,  title: "モンスターハンターワイルズ デラックスエディション", platform: "Switch 2", sales: 78997 },
    { rank: 4,  title: "ドラゴンクエストモンスターズ4 枯れ木の国のビアンカ・フローラ", platform: "PS5", sales: 40349 },
    { rank: 5,  title: "ゼルダの伝説 時のオカリナ", platform: "Switch 2", sales: 22807 },
    { rank: 6,  title: "Nintendo Switch Sports Resort", platform: "Switch 2", sales: 16385 },
    { rank: 7,  title: "リズム天国 ミラクルスターズ", platform: "Switch", sales: 15204 },
    { rank: 8,  title: "グランド・セフト・オートVI", platform: "PS5", sales: 12084 },
    { rank: 9,  title: "トモダチコレクション わくわく生活", platform: "Switch", sales: 10370 },
    { rank: 10,  title: "スプラトゥーン レイダース", platform: "Switch 2", sales: 6864 },
  ],
};
