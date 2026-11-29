const e=`Given total stone weight and a list of all reachable subset weights, return the largest reachable weight at most half the total. Zero is always reachable.

**Examples**

\`\`\`text
total = 11
reachable = [0, 2, 4, 5, 6, 7, 9, 11]
Output = 5
\`\`\`

\`\`\`text
total = 8
reachable = [0, 4, 8]
Output = 4
\`\`\``,t=[{title:"Choose a reachable pile near half",intuition:"The smaller pile can never exceed half of the combined weight. Among legal smaller piles, a heavier one makes the two piles closer.",approach:"Begin with the empty pile. Return that weight.",hints:["You can swap the labels of the piles, so only search for the lighter one."],code:`function solve(total, reachable) {
    let best = 0;
    for (const weight of reachable) {
        if (2 * weight <= total) best = Math.max(best, weight);
    }
    return best;
}`,pythonCode:`def solve(total, reachable):
    best = 0
    for weight in reachable:
        if 2 * weight <= total:
            best = max(best, weight)
    return best`,englishPseudocode:{javascript:`FUNCTION Choose a reachable pile near half
    Begin with the empty pile.
    For every attainable weight that could be the smaller pile, keep the heaviest seen.
    Return that weight.`,python:`FUNCTION Choose a reachable pile near half
    Begin with the empty pile.
    For every attainable weight that could be the smaller pile, keep the heaviest seen.
    Return that weight.`},walkthrough:`With total 11 and reachable weights [0, 2, 4, 5, 6, 7, 9, 11], the smaller pile cannot exceed 5.
The best eligible weight climbs from 0 to 2, then 4, then 5.
The other pile weighs 6, leaving a difference of 1.`,pythonWalkthrough:`With total 11 and reachable weights [0, 2, 4, 5, 6, 7, 9, 11], the smaller pile cannot exceed 5.
The best eligible weight climbs from 0 to 2, then 4, then 5.
The other pile weighs 6, leaving a difference of 1.`,explanation:"As the smaller pile gains one unit, the other loses one. The best reachable weight up to half minimizes their difference.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"Number of reachable subset weights."},example:`total = 11
reachable = [0, 2, 4, 5, 6, 7, 9, 11]
Output = 5`}],a=[{args:[11,[0,2,4,5,6,7,9,11]],want:5},{args:[8,[0,4,8]],want:4}],h={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,h as default,e as descriptionMarkdown,t as solutions};
