const e=`At the first toll of [2, 5], record the cost paid so far with the pass unused and the cost with it already used. Extend each situation to the second toll.

Return two [unused, used] cost pairs, one for each of the two successive nonnegative tolls.

**Examples**

\`\`\`text
a = 2
b = 5
Output = [[2, 0], [7, 2]]
\`\`\`

\`\`\`text
a = 6
b = 1
Output = [[6, 0], [7, 1]]
\`\`\``,t=[{title:"Keep two answers at one square",intuition:"Keep the least payment for two distinct situations. A used pass at the second toll was either spent earlier or spent on this toll.",approach:"For each of the two visited cells record both possible payment states, first keeping the pass and then having used it.",hints:["Could the pass already have been used before you reached the second toll?"],code:`function solve(a, b) {
    let unused = a;
    let used = 0;
    let nextUnused = unused + b;
    let nextUsed = Math.min(used + b, unused);
    return [[unused, used], [nextUnused, nextUsed]];
}`,pythonCode:`def solve(a, b):
    unused = a
    used = 0
    nextUnused = unused + b
    nextUsed = min(used + b, unused)
    return [[unused, used], [nextUnused, nextUsed]]`,englishPseudocode:{javascript:`FUNCTION record both pass states after each of two tolls
    At the first toll, paying leaves the pass unused and waiving leaves zero paid
    At the second toll:
        Add its price to the unused path to keep the pass
        Compare paying after an earlier waiver with waiving this toll now
    Return both pairs in visit order, unused cost first`,python:`FUNCTION record both pass states after each of two tolls
    At the first toll, paying leaves the pass unused and waiving leaves zero paid
    At the second toll:
        Add its price to the unused path to keep the pass
        Compare paying after an earlier waiver with waiving this toll now
    Return both pairs in visit order, unused cost first`},walkthrough:`1. At toll 2 the costs are [2,0].
2. At toll 5 an unused pass means paying 2+5=7.
3. With the pass used, compare 0+5=5 against 2+0=2.
4. Return [[2,0],[7,2]].`,pythonWalkthrough:`1. At toll 2 the costs are [2,0].
2. At toll 5 an unused pass means paying 2+5=7.
3. With the pass used, compare 0+5=5 against 2+0=2.
4. Return [[2,0],[7,2]].`,explanation:"The less expensive arrival at the first cell has already spent the pass. Throwing away the more expensive unused arrival would lose the opportunity to waive a larger second toll.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 5
Output = [[2, 0], [7, 2]]`}],s=[{args:[2,5],want:[[2,0],[7,2]]},{args:[6,1],want:[[6,0],[7,1]]}],n={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,n as default,e as descriptionMarkdown,t as solutions};
