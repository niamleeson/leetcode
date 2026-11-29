const e=`Cutting anywhere in a piece costs 7. Finishing the two sides costs (2, 3) after the first candidate cut or (1, 3) after the second. Choose the cheaper first cut.

sides contains at least one [left finishing cost, right finishing cost] pair. Return [candidate index, full cost].

**Examples**

\`\`\`text
price = 7
sides = [[2, 3], [1, 3]]
Output = [1, 11]
\`\`\`

\`\`\`text
price = 5
sides = [[0, 1], [1, 0]]
Output = [0, 6]
\`\`\``,t=[{title:"Choose a cut in one interval",intuition:"Every candidate pays the same immediate price, but its side costs can differ. Return the winning candidate’s zero-based position and cost, preferring the first on ties. There is at least one candidate.",approach:"Track a best candidate and cost while comparing the supplied pairs of side costs.",hints:["Write the full cost for each proposed first cut before comparing them."],code:`function solve(price, sides) {
    let best = Infinity;
    let choice = 0;
    for (let i = 0; i < sides.length; i++) {
        let total = (price + sides[i][0]) + sides[i][1];
        if (total < best) {
            best = total;
            choice = i;
        }
    }
    return [choice, best];
}`,pythonCode:`def solve(price, sides):
    best = float("inf")
    choice = 0
    for i in range(len(sides)):
        total = price + sides[i][0] + sides[i][1]
        if total < best:
            best = total
            choice = i
    return [choice, best]`,englishPseudocode:{javascript:`FUNCTION choose the cheapest proposed first cut
    Start with no winning cost
    For each candidate’s left and right finishing costs:
        Add both to the immediate price
        Remember the candidate when its total improves the best
    Return its position and cost`,python:`FUNCTION choose the cheapest proposed first cut
    Start with no winning cost
    For each candidate’s left and right finishing costs:
        Add both to the immediate price
        Remember the candidate when its total improves the best
    Return its position and cost`},walkthrough:`1. Candidate 0 costs 7+2+3=12. Save [0,12].
2. Candidate 1 costs 7+1+3=11. It improves the record.
3. Return [1,11].`,pythonWalkthrough:`1. Candidate 0 costs 7+2+3=12. Save [0,12].
2. Candidate 1 costs 7+1+3=11. It improves the record.
3. Return [1,11].`,explanation:"The immediate price can stay constant across candidates because the current piece has not yet been cut.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"Number of candidate cuts."},example:`price = 7
sides = [[2, 3], [1, 3]]
Output = [1, 11]`}],n=[{args:[7,[[2,3],[1,3]]],want:[1,11]},{args:[5,[[0,1],[1,0]]],want:[0,6]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
