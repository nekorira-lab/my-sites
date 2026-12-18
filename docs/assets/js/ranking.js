/* ============================================================
   ranking.js — ファミ通 週間ゲームソフト販売ランキング
   参照元: https://www.famitsu.com/ranking/game-sales
   ※ このファイルは GitHub Actions により毎週自動更新されます
   ============================================================ */

const weeklyRanking = {
  period:     "2026年12月07日～2026年12月13日",
  source:     "ファミ通",
  sourceUrl:  "https://www.famitsu.com/ranking/game-sales",
  updatedAt:  "2026-12-18",
  items: [
    { rank: 1,  title: "レイトン教授と蒸気の新世界 Nintendo Switch 2 Edition", platform: "Switch 2", sales: 77522 },
    { rank: 2,  title: "レイトン教授と蒸気の新世界", platform: "Switch", sales: 51264 },
    { rank: 3,  title: "リズム天国 ミラクルスターズ", platform: "Switch", sales: 28671 },
    { rank: 4,  title: "Nintendo Switch Sports Resort", platform: "Switch 2", sales: 25291 },
    { rank: 5,  title: "モンスターハンターワイルズ デラックスエディション", platform: "Switch 2", sales: 24318 },
    { rank: 6,  title: "ゼルダの伝説 時のオカリナ", platform: "Switch 2", sales: 24064 },
    { rank: 7,  title: "ドラゴンクエストモンスターズ4 枯れ木の国のビアンカ・フローラ", platform: "Switch 2", sales: 23254 },
    { rank: 8,  title: "進撃の巨人3", platform: "Switch 2", sales: 22834 },
    { rank: 9,  title: "ドラゴンクエストモンスターズ4 枯れ木の国のビアンカ・フローラ", platform: "Switch", sales: 17782 },
    { rank: 10,  title: "進撃の巨人3", platform: "PS5", sales: 17084 },
  ],
};
