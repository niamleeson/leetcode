const t=`Cards are labeled from 1 through n. Each listed threshold gives one sticker to every card with a label at least that threshold. Return the total stickers given out. Each threshold is a positive integer.

**Examples**

\`\`\`text
n = 5
thresholds = [3, 5, 8]
Output = 4
\`\`\`

\`\`\`text
n = 1
thresholds = []
Output = 0
\`\`\``,e=[{title:"Count all the threshold stickers",intuition:"You can count the recipients of each sticker separately, including cards that receive more than one kind.",approach:"Count the recipient labels independently for each threshold and add those counts.",hints:["When two thresholds reward the same card, should it contribute once or twice?"],code:`function solve(n, thresholds) {
    let total = 0;
    for (const start of thresholds) {
        if (start <= n) total += n - start + 1;
    }
    return total;
}`,pythonCode:`def solve(n, thresholds):
    total = 0
    for start in thresholds:
        if start <= n:
            total += n - start + 1
    return total`,englishPseudocode:{javascript:`FUNCTION count all the threshold stickers
    For each sticker threshold:
        Count all labels from that threshold to the last card
        Add that count to the stickers already given out
    Return all stickers counted`,python:`FUNCTION count all the threshold stickers
    For each sticker threshold:
        Count all labels from that threshold to the last card
        Add that count to the stickers already given out
    Return all stickers counted`},walkthrough:`For five cards, threshold 3 gives stickers to 3, 4 and 5.
Threshold 5 gives one more to card 5. Threshold 8 gives none.
Return 4 stickers.`,pythonWalkthrough:`For five cards, threshold 3 gives stickers to 3, 4 and 5.
Threshold 5 gives one more to card 5. Threshold 8 gives none.
Return 4 stickers.`,explanation:"Cards that qualify for two thresholds belong in both recipient counts because they receive two stickers.",timeComplexity:"O(T)",spaceComplexity:"O(1)",variables:{T:"number of sticker thresholds"},example:`n = 5
thresholds = [3, 5, 8]
Output = 4`}],s=[{args:[5,[3,5,8]],want:4},{args:[1,[]],want:0},{args:[5,[3,3]],want:6}],n={descriptionMarkdown:t,solutions:e,cases:s};export{s as cases,n as default,t as descriptionMarkdown,e as solutions};
