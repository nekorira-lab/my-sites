/* ============================================================
   ranking.js — ファミ通 週間ゲームソフト販売ランキング
   参照元: https://www.famitsu.com/ranking/game-sales
   ※ このファイルは GitHub Actions により毎週自動更新されます
   ============================================================ */

const weeklyRanking = {
  period:     "2026年11月23日～2026年11月29日",
  source:     "ファミ通",
  sourceUrl:  "https://www.famitsu.com/ranking/game-sales",
  updatedAt:  "2026-12-04",
  items: [
    { rank: 1,  title: "グランド・セフト・オートVI", platform: "PS5", sales: 48124 },
    { rank: 2,  title: "ゼルダの伝説 時のオカリナ", platform: "Switch 2", sales: 29647 },
    { rank: 3,  title: "Nintendo Switch Sports Resort", platform: "Switch 2", sales: 12764 },
    { rank: 4,  title: "リズム天国 ミラクルスターズ", platform: "Switch", sales: 10401 },
    { rank: 5,  title: "トモダチコレクション わくわく生活", platform: "Switch", sales: 5433 },
    { rank: 6,  title: "楽園追放 -The Stellar Angel-", platform: "Switch", sales: 3970 },
    { rank: 7,  title: "スプラトゥーン レイダース", platform: "Switch 2", sales: 3686 },
    { rank: 8,  title: "Minecraft", platform: "Switch 2", sales: 3610 },
    { rank: 9,  title: "マリオカート ワールド", platform: "Switch 2", sales: 3012 },
    { rank: 10,  title: "Minecraft", platform: "Switch", sales: 2927 },
  ],
};
