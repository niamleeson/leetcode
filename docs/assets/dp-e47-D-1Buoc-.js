const e=`Start at the first position and finish at the last. Each jump moves forward at most three positions. Use a direct scan to find the best score ending at each position.

Include the score of the starting position and every landing. Return all ending scores.

**Examples**

\`\`\`text
values = [4, -2, 3, -1, 5]
Output = [4, 2, 7, 6, 12]
\`\`\`

\`\`\`text
values = [-5, -2]
Output = [-5, -7]
\`\`\`

\`\`\`text
values = []
Output = []
\`\`\``,n=[{title:"Score a jump with three predecessors",intuition:"Every path collects the score of its landing cell. Its previous landing must be one, two or three positions earlier, so the best of those saved scores is enough.",approach:"For each position, inspect at most three saved predecessor scores, take their maximum and add the landing value. Record the new score.",hints:["Which earlier positions can land on the current position in one legal jump?"],code:`function solve(values) {
    if (!values.length) return [];
    const best = [values[0]];
    for (let i = 1; i < values.length; i++) {
        let before = -Infinity;
        for (let j = Math.max(0, i - 3); j < i; j++) {
            before = Math.max(before, best[j]);
        }
        best.push(before + values[i]);
    }
    return best;
}`,pythonCode:`def solve(values):
    if not values:
        return []
    best = [values[0]]
    for i in range(1, len(values)):
        before = max(best[j] for j in range(max(0, i - 3), i))
        best.append(before + values[i])
    return best`,englishPseudocode:{javascript:`FUNCTION score a jump with three predecessors
    Begin at the first position with its own score
    For each later position:
        Inspect the saved path score for every legal preceding landing
        Add the best of those scores to the required landing’s value
    Return the best scores ending at each input position, or an empty list for empty input`,python:`FUNCTION score a jump with three predecessors
    Begin at the first position with its own score
    For each later position:
        Inspect the saved path score for every legal preceding landing
        Add the best of those scores to the required landing’s value
    Return the best scores ending at each input position, or an empty list for empty input`},walkthrough:`For [4,-2,3,-1,5], position 0 earns 4.
Position 1 earns 4−2=2.
Position 2 takes the best of 4 and 2, earning 7.
Position 3 takes the best of 4,2,7, earning 6.
Position 4 can read only 2,7,6, earning 7+5=12.
Return [4,2,7,6,12].`,pythonWalkthrough:`For [4,-2,3,-1,5], position 0 earns 4.
Position 1 earns 4−2=2.
Position 2 takes the best of 4 and 2, earning 7.
Position 3 takes the best of 4,2,7, earning 6.
Position 4 can read only 2,7,6, earning 7+5=12.
Return [4,2,7,6,12].`,explanation:"The starting position and the destination must both be visited. Initializing a new predecessor search below every legal score keeps negative-valued landings in the calculation.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of positions; at most three earlier scores are inspected per position"},example:`values = [4, -2, 3, -1, 5]
Output = [4, 2, 7, 6, 12]`}],t=[{args:[[4,-2,3,-1,5]],want:[4,2,7,6,12]},{args:[[-5,-2]],want:[-5,-7]},{args:[[]],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
