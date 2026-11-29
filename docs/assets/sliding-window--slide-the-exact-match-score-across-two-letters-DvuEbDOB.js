const n=`An alphabet has only a and b, represented by slots 0 and 1. Given target counts, current-window counts, and the outgoing and incoming slots, return [new window counts,new number of exactly matching slots]. Process the incoming letter first.

**Examples**

\`\`\`text
need = [2, 1]
counts = [2, 1]
outgoing = 1
incoming = 1
Output = [[2, 1], 2]
\`\`\`

\`\`\`text
need = [2, 1]
counts = [1, 2]
outgoing = 1
incoming = 0
Output = [[2, 1], 2]
\`\`\`

\`\`\`text
need = [2, 1]
counts = [2, 1]
outgoing = 0
incoming = 1
Output = [[1, 2], 0]
\`\`\``,t=[{title:"Slide the exact-match score across two letters",intuition:"The two updates may touch the same slot, so its second old count is the result of its first update.",approach:"Maintain one score and update only the affected slot for each insertion or removal.",hints:["Process the two changes one after the other even when the letters are identical."],code:`function solve(need, counts, outgoing, incoming) {
    let matches = 0;
    for (let i = 0; i < 2; i++) {
        if (counts[i] === need[i]) {
            matches += 1;
        }
    }
    for (const [slot, change] of [[incoming, 1], [outgoing, -1]]) {
        if (counts[slot] === need[slot]) {
            matches -= 1;
        }
        counts[slot] += change;
        if (counts[slot] === need[slot]) {
            matches += 1;
        }
    }
    return [counts, matches];
}`,pythonCode:`def solve(need, counts, outgoing, incoming):
    matches = 0
    for i in range(2):
        if counts[i] == need[i]:
            matches += 1
    for slot, change in [[incoming,1],[outgoing,-1]]:
        if counts[slot] == need[slot]:
            matches -= 1
        counts[slot] += change
        if counts[slot] == need[slot]:
            matches += 1
    return [counts,matches]`,englishPseudocode:{javascript:`FUNCTION shift an exact-match window
    Count the two initially exact slots
    For the incoming copy and then the outgoing copy:
        Remove that slot’s old equality contribution
        Apply the change and restore its contribution if equality now holds
    Return the updated counts and score`,python:`FUNCTION shift an exact-match window
    Count the two initially exact slots
    For the incoming copy and then the outgoing copy:
        Remove that slot’s old equality contribution
        Apply the change and restore its contribution if equality now holds
    Return the updated counts and score`},walkthrough:`1. Target and current counts are [2,1]. Two slots initially match.
2. A b arrives, changing its count 1→2 and lowering matches to 1.
3. The same b leaves, restoring 2→1 and both matches. Return [[2,1],2].`,pythonWalkthrough:`1. Target and current counts are [2,1]. Two slots initially match.
2. A b arrives, changing its count 1→2 and lowering matches to 1.
3. The same b leaves, restoring 2→1 and both matches. Return [[2,1],2].`,explanation:"For a 26-letter alphabet, all counts matching means the score is 26. Untouched letters retain their previous contributions.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`need = [2, 1]
counts = [2, 1]
outgoing = 1
incoming = 1
Output = [[2, 1], 2]`}],e=[{args:[[2,1],[2,1],1,1],want:[[2,1],2]},{args:[[2,1],[1,2],1,0],want:[[2,1],2]},{args:[[2,1],[2,1],0,1],want:[[1,2],0]}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
