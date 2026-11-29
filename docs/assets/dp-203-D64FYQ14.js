const e=`Each player removes one or two stones. A player with no move loses. Mark piles of sizes 0, 1, and 2 as winning or losing for the player whose turn it is.

stones is 0, 1 or 2 in this warm-up. Return a list indexed by starting pile size.

**Examples**

\`\`\`text
stones = 2
Output = [false, true, true]
\`\`\`

\`\`\`text
stones = 1
Output = [false, true]
\`\`\``,n=[{title:"Leave the opponent an empty pile",intuition:"For these three starting positions, a nonempty pile may be emptied in one legal move. The opponent then has no move.",approach:"Use the empty pile as a loss and test moves that leave it to the opponent.",hints:["Who wins if the player to move has zero stones?"],code:`function solve(stones) {
    const wins = [false];
    if (stones >= 1) wins.push(true);
    if (stones >= 2) wins.push(true);
    return wins;
}`,pythonCode:`def solve(stones):
    wins = [False]
    if stones >= 1:
        wins.append(True)
    if stones >= 2:
        wins.append(True)
    return wins`,englishPseudocode:{javascript:`FUNCTION leave the opponent an empty pile
    Mark the empty pile as losing
    If a one-stone position is requested, mark it winning by removing one
    If a two-stone position is requested, mark it winning by removing two
    Return the outcomes from zero through the requested pile size`,python:`FUNCTION leave the opponent an empty pile
    Mark the empty pile as losing
    If a one-stone position is requested, mark it winning by removing one
    If a two-stone position is requested, mark it winning by removing two
    Return the outcomes from zero through the requested pile size`},walkthrough:`Classify through 2: from 0 no move exists, so mark false.
From 1 remove 1, leaving the losing zero.
From 2 remove 2 with the same result.
Return [false,true,true].`,pythonWalkthrough:`Classify through 2: from 0 no move exists, so mark false.
From 1 remove 1, leaving the losing zero.
From 2 remove 2 with the same result.
Return [false,true,true].`,explanation:"A winning move needs just one losing destination for the next player.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`stones = 2
Output = [false, true, true]`}],t=[{args:[2],want:[!1,!0,!0]},{args:[1],want:[!1,!0]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
