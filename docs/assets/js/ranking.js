/* ============================================================
   ranking.js — ファミ通 週間ゲームソフト販売ランキング
   参照元: https://www.famitsu.com/ranking/game-sales
   ※ このファイルは GitHub Actions により毎週自動更新されます
   ============================================================ */

const weeklyRanking = {
  period:     "2026年11月09日～2026年11月15日",
  source:     "ファミ通",
  sourceUrl:  "https://www.famitsu.com/ranking/game-sales",
  updatedAt:  "2026-11-20",
  items: [
    { rank: 1,  title: "ゼルダの伝説 時のオカリナ", platform: "Switch 2", sales: 86097 },
    { rank: 2,  title: "メタファー：リファンタジオ", platform: "Switch 2", sales: 11167 },
    { rank: 3,  title: "Nintendo Switch Sports Resort", platform: "Switch 2", sales: 11086 },
    { rank: 4,  title: "リズム天国 ミラクルスターズ", platform: "Switch", sales: 7779 },
    { rank: 5,  title: "Minecraft Dungeons II", platform: "Switch", sales: 4264 },
    { rank: 6,  title: "トモダチコレクション わくわく生活", platform: "Switch", sales: 3991 },
    { rank: 7,  title: "スプラトゥーン レイダース", platform: "Switch 2", sales: 2863 },
    { rank: 8,  title: "ピクミン4 Nintendo Switch 2 Edition ＋ だれでもチャレンジ！ ダンドリ検定", platform: "Switch 2", sales: 2854 },
    { rank: 9,  title: "Minecraft", platform: "Switch 2", sales: 2630 },
    { rank: 10,  title: "ファイナルファンタジー レゾナンス", platform: "PS5", sales: 2543 },
  ],
};
