const e=`Write solve(stones, required). Starting with the given pile, take exactly the required number of stones. Decrease the next requirement by one after each successful move. Stop if the pile is too small or the next requirement is zero. Return [successful moves, stones left]. Both inputs are nonnegative integers up to 100.

**Examples**

\`\`\`text
stones = 10
required = 4
Output = [4, 0]
\`\`\`

\`\`\`text
stones = 3
required = 4
Output = [0, 3]
\`\`\``,t={question:"With seven stones and a required move of four, does the second move succeed? What has to change before testing the loop again?",answer:"After the first move there are three stones, and the next move requires exactly three. Update both numbers before checking again. Equality permits a move."},n=[{title:"Update the pile and the next move",intuition:"Once you know the pile and the next requirement, the next move is fixed. The move count records what already happened.",approach:"Check affordability first. Deduct the current cost, lower the cost for the following move and count one success. Stop before a failed move changes anything.",hints:["A pile of exactly four covers a move of four.","Which number would you subtract if you lowered the requirement too early?"],code:`function solve(stones, required) {
    let moves = 0;
    while (required > 0 && stones >= required) {
        stones -= required;
        required--;
        moves++;
    }
    return [moves, stones];
}`,pythonCode:`def solve(stones, required):
    moves = 0
    while required > 0 and stones >= required:
        stones -= required
        required -= 1
        moves += 1
    return [moves, stones]`,englishPseudocode:{javascript:`FUNCTION simulate shrinking moves
    Start with zero moves
    While the requirement is positive and fits
        Remove the current requirement
        Reduce the next requirement by one
        Count one successful move
    Return the count and the remaining stones`,python:`FUNCTION simulate shrinking moves
    Start with zero moves
    While the requirement is positive and fits
        Remove the current requirement
        Reduce the next requirement by one
        Count one successful move
    Return the count and the remaining stones`},walkthrough:`1. Take 4 from 10. Now 6 remain and the next move costs 3.
2. Take 3 from 6, then 2 from 3. Three moves have succeeded and one stone remains.
3. The next move costs 1. Take that stone too and stop with four successful moves.`,pythonWalkthrough:`1. Take 4 from 10. Now 6 remain and the next move costs 3.
2. Take 3 from 6, then 2 from 3. Three moves have succeeded and one stone remains.
3. The next move costs 1. Take that stone too and stop with four successful moves.`,explanation:"Every iteration simulates one legal move. With a decreasing positive cost there can be at most as many successful moves as the initial requirement. In a two-player game, an odd count means the first player made the last legal move.",timeComplexity:"O(r + 1)",spaceComplexity:"O(1)",variables:{r:"initial move requirement"},example:`stones = 10
required = 4
Output = [4, 0]`}],o=[{args:[10,4],want:[4,0]},{args:[3,4],want:[0,3]},{args:[0,1],want:[0,0]},{args:[4,4],want:[1,0]},{args:[10,0],want:[0,10]},{args:[15,5],want:[5,0]},{args:[50,10],want:[7,1]}],s={descriptionMarkdown:e,designCheck:t,solutions:n,cases:o};export{o as cases,s as default,e as descriptionMarkdown,t as designCheck,n as solutions};
