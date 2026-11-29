const e=`The previous list contains exactly k distinct entries in arrival order, where k may be zero. For one incoming value, first test whether it repeats within distance k. Return [is repeat, last k entries after arrival], retaining duplicates in this illustrative history.

**Examples**

\`\`\`text
previous = [1, 2]
incoming = 1
Output = [true, [2, 1]]
\`\`\`

\`\`\`text
previous = [1, 2]
incoming = 3
Output = [false, [2, 3]]
\`\`\`

\`\`\`text
previous = []
incoming = 4
Output = [false, []]
\`\`\``,n=[{title:"Check the distance limit before eviction",intuition:"An entry at the distance limit still qualifies now even though it will be too old for the following arrival.",approach:"Check before eviction, then replace the oldest entry with the new one for the next turn.",hints:["Include the oldest entry in the comparison for this turn."],code:`function solve(previous, incoming) {
    let hit = false;
    for (const value of previous) {
        if (value === incoming) {
            hit = true;
        }
    }
    if (previous.length === 0) {
        return [hit, []];
    }
    let nextWindow = previous.slice(1);
    nextWindow.push(incoming);
    return [hit, nextWindow];
}`,pythonCode:`def solve(previous, incoming):
    hit = False
    for value in previous:
        if value == incoming:
            hit = True
    if len(previous) == 0:
        return [hit,[]]
    nextWindow = previous[1:]
    nextWindow.append(incoming)
    return [hit,nextWindow]`,englishPseudocode:{javascript:`FUNCTION check one arrival at the distance limit
    Look for the arriving value among all previously eligible entries
    For zero distance keep the history empty
    Otherwise let the oldest entry leave only after checking it
    Record the incoming entry and return both the decision and new history`,python:`FUNCTION check one arrival at the distance limit
    Look for the arriving value among all previously eligible entries
    For zero distance keep the history empty
    Otherwise let the oldest entry leave only after checking it
    Record the incoming entry and return both the decision and new history`},walkthrough:`1. For [1,2] and incoming 1, the older 1 is exactly two positions away.
2. It qualifies, so record a repeat before removing that oldest slot.
3. The new two entries are [2,1]. Return [true,[2,1]].`,pythonWalkthrough:`1. For [1,2] and incoming 1, the older 1 is exactly two positions away.
2. It qualifies, so record a repeat before removing that oldest slot.
3. The new two entries are [2,1]. Return [true,[2,1]].`,explanation:"The real search can return immediately upon a hit. Until its first hit, all stored values are distinct and a set is sufficient.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"Size of the earlier window."},example:`previous = [1, 2]
incoming = 1
Output = [true, [2, 1]]`}],t=[{args:[[1,2],1],want:[!0,[2,1]]},{args:[[1,2],3],want:[!1,[2,3]]},{args:[[],4],want:[!1,[]]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
