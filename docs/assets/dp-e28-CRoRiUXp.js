const e=`In the board exercise, replace the moves on one square with the retry rule. Recompute that square before the earlier squares that lead to it.

Ordinary squares move forward one or two with equal probability. The retry square either stays put or moves one square, also equally likely.

**Examples**

\`\`\`text
finish = 3
retry = 2
Output = 3
\`\`\`

\`\`\`text
finish = 1
retry = 0
Output = 2
\`\`\``,t=[{title:"Allow a retry on the board",intuition:"At the special square a fair flip either retries there or advances exactly one square. Leaving it costs two flips on average, then its successor still needs finishing.",approach:"Price the retry square by its expected exit cost and apply the ordinary move rule to the other squares.",hints:["After the retry square finally releases you, where are you?"],code:`function solve(finish, retry) {
    let expected = Array(finish + 2).fill(0);
    for (let pos = finish - 1; pos > -1; pos--) {
        if (pos === retry) {
            expected[pos] = 2 + expected[pos + 1];
        } else {
            expected[pos] = 1 + ((expected[pos + 1] + expected[pos + 2]) / 2);
        }
    }
    return expected[0];
}`,pythonCode:`def solve(finish, retry):
    expected = [0] * (finish + 2)
    for pos in range(finish - 1, -1, -1):
        if pos == retry:
            expected[pos] = 2 + expected[pos + 1]
        else:
            expected[pos] = 1 + (expected[pos + 1] + expected[pos + 2]) / 2
    return expected[0]`,englishPseudocode:{javascript:`FUNCTION price a board with one retry square
    Give finished positions zero cost
    For each earlier square in reverse order:
        On the retry square, add two expected flips to the next square’s remaining cost
        Else pay one flip plus the average of the two ordinary successors
    Return the expectation at the start`,python:`FUNCTION price a board with one retry square
    Give finished positions zero cost
    For each earlier square in reverse order:
        On the retry square, add two expected flips to the next square’s remaining cost
        Else pay one flip plus the average of the two ordinary successors
    Return the expectation at the start`},walkthrough:`Finish 3, retry on 2.
Square 2 costs 2 to advance to the finish.
Square 1 costs 1 + (2 + 0)/2 = 2.
Square 0 costs 1 + (2 + 2)/2 = 3.`,pythonWalkthrough:`Finish 3, retry on 2.
Square 2 costs 2 to advance to the finish.
Square 1 costs 1 + (2 + 0)/2 = 2.
Square 0 costs 1 + (2 + 2)/2 = 3.`,explanation:"Treating repeated attempts as a single expected exit cost restores the ordinary backward dependency.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of unfinished squares."},example:`finish = 3
retry = 2
Output = 3`}],r=[{args:[3,2],want:3},{args:[1,0],want:2}],s={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,s as default,e as descriptionMarkdown,t as solutions};
