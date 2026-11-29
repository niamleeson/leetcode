const t=`From one pair of positions the joint moves can earn 5 now and 2 later, or 3 now and 6 later. Choose the better total, counting any shared landing once.

Each entry [now, later] is a legal joint move. Its current reward already counts a shared landing once. The nonempty list uses zero-based indices.

**Examples**

\`\`\`text
choices = [[5, 2], [3, 6]]
Output = [1, 9]
\`\`\`

\`\`\`text
choices = [[3, 1], [2, 2]]
Output = [0, 4]
\`\`\``,e=[{title:"Use the best continuation",intuition:"A joint move earns rewards on its landing row and leaves a particular pair of columns for the future. Compare complete totals.",approach:"Compare each candidate’s current gain plus future gain. Record the first best index along with its combined score.",hints:["The largest reward on this row need not lead to the largest total."],code:`function solve(choices) {
    let bestIndex = 0;
    let best = choices[0][0] + choices[0][1];
    for (let i = 1; i < choices.length; i++) {
        const total = choices[i][0] + choices[i][1];
        if (total > best) {
            best = total;
            bestIndex = i;
        }
    }
    return [bestIndex, best];
}`,pythonCode:`def solve(choices):
    bestIndex = 0
    best = sum(choices[0])
    for i in range(1, len(choices)):
        total = sum(choices[i])
        if total > best:
            best = total
            bestIndex = i
    return [bestIndex, best]`,englishPseudocode:{javascript:`FUNCTION use the best continuation
    Score each candidate by adding its current reward to its saved continuation
    Keep the first candidate attaining the highest total
    Return its index together with that total`,python:`FUNCTION use the best continuation
    Score each candidate by adding its current reward to its saved continuation
    Keep the first candidate attaining the highest total
    Return its index together with that total`},walkthrough:`Choice 0 gives 5 now and 2 later, totaling 7.
Choice 1 gives 3 now and 6 later, totaling 9.
Choose index 1 and return [1,9].`,pythonWalkthrough:`Choice 0 gives 5 now and 2 later, totaling 7.
Choice 1 gives 3 now and 6 later, totaling 9.
Choose index 1 and return [1,9].`,explanation:"The continuation belongs to a particular destination pair. Evaluating it together with that pair’s present reward lets a smaller immediate gain beat a tempting but expensive detour.",timeComplexity:"O(M)",spaceComplexity:"O(1)",variables:{M:"number of supplied candidate joint moves"},example:`choices = [[5, 2], [3, 6]]
Output = [1, 9]`}],n=[{args:[[[5,2],[3,6]]],want:[1,9]},{args:[[[3,1],[2,2]]],want:[0,4]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
