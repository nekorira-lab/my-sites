/* ============================================================
   ranking.js — ファミ通 週間ゲームソフト販売ランキング
   参照元: https://www.famitsu.com/ranking/game-sales
   ※ このファイルは GitHub Actions により毎週自動更新されます
   ============================================================ */

const weeklyRanking = {
  period:     "2026年11月16日～2026年11月22日",
  source:     "ファミ通",
  sourceUrl:  "https://www.famitsu.com/ranking/game-sales",
  updatedAt:  "2026-11-27",
  items: [
    { rank: 1,  title: "グランド・セフト・オートVI", platform: "PS5", sales: 200759 },
    { rank: 2,  title: "ゼルダの伝説 時のオカリナ", platform: "Switch 2", sales: 35295 },
    { rank: 3,  title: "Nintendo Switch Sports Resort", platform: "Switch 2", sales: 10486 },
    { rank: 4,  title: "リズム天国 ミラクルスターズ", platform: "Switch", sales: 7830 },
    { rank: 5,  title: "トモダチコレクション わくわく生活", platform: "Switch", sales: 4570 },
    { rank: 6,  title: "スプラトゥーン レイダース", platform: "Switch 2", sales: 3077 },
    { rank: 7,  title: "桃太郎電鉄2 ～あなたの町も きっとある～ 東日本編＋西日本編", platform: "Switch", sales: 2969 },
    { rank: 8,  title: "Minecraft", platform: "Switch 2", sales: 2869 },
    { rank: 9,  title: "メタファー：リファンタジオ", platform: "Switch 2", sales: 2426 },
    { rank: 10,  title: "桃太郎電鉄2 ～あなたの町も きっとある～ Nintendo Switch 2 Edition 東日本編＋西日本編", platform: "Switch 2", sales: 2385 },
  ],
};
