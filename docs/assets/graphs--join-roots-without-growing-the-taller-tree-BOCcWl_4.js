const n=`Given the nonnegative ranks of two different roots a and b, return [winning root label, new rank]. Attach the lower-rank tree under the higher-rank tree. For equal ranks, choose a.

**Examples**

\`\`\`text
rank_a = 2
rank_b = 2
Output = ["a", 3]
\`\`\`

\`\`\`text
rank_a = 1
rank_b = 3
Output = ["b", 3]
\`\`\`

\`\`\`text
rank_a = 4
rank_b = 0
Output = ["a", 4]
\`\`\``,e=[{title:"Join roots without growing the taller tree",intuition:"Joining a shorter tree beneath a taller one need not increase the height bound. Equal ranks allow an extra level.",approach:"Choose the larger-rank root as the parent. When ranks tie, choose a and increase its rank once.",hints:["Which connection leaves the larger tree’s existing height intact?"],code:`function solve(rankA, rankB) {
    if (rankA > rankB) {
        return ["a", rankA];
    }
    if (rankB > rankA) {
        return ["b", rankB];
    }
    return ["a", rankA + 1];
}`,pythonCode:`def solve(rank_a, rank_b):
    if rank_a > rank_b:
        return ["a", rank_a]
    if rank_b > rank_a:
        return ["b", rank_b]
    return ["a", rank_a + 1]`,englishPseudocode:{javascript:`FUNCTION join roots without growing the taller tree
    If the first rank is larger, keep root a and its rank
    If the second rank is larger, keep root b and its rank
    If tied, keep a and increase its rank once
    Return the chosen root and rank`,python:`FUNCTION join roots without growing the taller tree
    If the first rank is larger, keep root a and its rank
    If the second rank is larger, keep root b and its rank
    If tied, keep a and increase its rank once
    Return the chosen root and rank`},walkthrough:`Both roots have rank 2.
Choose a on the tie and let b point to it.
Increase the surviving root’s rank to 3. Return ["a",3].`,pythonWalkthrough:`Both roots have rank 2.
Choose a on the tie and let b point to it.
Increase the surviving root’s rank to 3. Return ["a",3].`,explanation:"The union-find alternative uses this choice after finding both roots. A successful merge between equal ranks is the only time it raises the stored rank.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`rank_a = 2
rank_b = 2
Output = ["a", 3]`}],t=[{args:[2,2],want:["a",3]},{args:[1,3],want:["b",3]},{args:[4,0],want:["a",4]}],a={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,a as default,n as descriptionMarkdown,e as solutions};
