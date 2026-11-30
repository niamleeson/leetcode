# Game Strategy

[Audit scope and results](README.md)

Each row follows one pattern from the last exercise in the November 29 baseline to its first catalog link. The difficulty counts cover all of that pattern’s catalog references. The finding describes the saved solution or the variant named in the finding.

| Pattern and former last exercise | First catalog link | All references (Easy / Medium / Hard) | What the handoff requires |
| --- | --- | --- | --- |
| [Move the opponent to a losing position](https://niamleeson.github.io/leetcode/#/algo-practice/topic/games?pattern=losing)<br>[Winning and losing piles](https://niamleeson.github.io/leetcode/#/algo-practice/topic/games?pattern=losing&lesson=dp-205) | [#292 Nim Game](https://niamleeson.github.io/leetcode/#/problem/292) · Easy · [saved implementation](https://github.com/niamleeson/leetcode/blob/7e4c0e4d9426b3f1a4db568746624924cd518907/public/catalog/6f9405b7c2eaa936/292.json) | 4 / 5 / 5 | Nim Game's stored solution uses the period-four losing positions. After solving tiny piles recursively, show why any move from four gives a winning reply and why the argument repeats for eight. |
| [Evaluate a move against an optimal reply](https://niamleeson.github.io/leetcode/#/algo-practice/topic/games?pattern=endgame)<br>[Predict the winner](https://niamleeson.github.io/leetcode/#/algo-practice/topic/games?pattern=endgame&lesson=dp-201) | [#486 Predict the Winner](https://niamleeson.github.io/leetcode/#/problem/486) · Medium · [saved implementation](https://github.com/niamleeson/leetcode/blob/7e4c0e4d9426b3f1a4db568746624924cd518907/public/solutions/486-328a9ab011ad9ac4.json) | 0 / 7 / 6 | #486's interval DP stores current-player score difference. The outer result treats a zero difference as a win for the first player. Explicitly evaluate a tied two-prize game before the real question. |
