const e=`Given BST values already in inorder sequence and a valid one-based rank k, return the value seen at the kth visit. Stop the scan as soon as the requested visit is reached.

**Examples**

\`\`\`text
inorder = [2, 5, 8]
k = 2
Output = 5
\`\`\`

\`\`\`text
inorder = [3]
k = 1
Output = 3
\`\`\``,n=[{title:"Count visits in sorted tree order",intuition:"Inorder visits a BST from smallest to largest.",approach:"Count visits while consuming the sorted traversal and stop at the requested rank.",hints:["Rank one corresponds to the very first visit."],code:`function solve(inorder, k) {
    let remaining = k;
    for (const value of inorder) {
        remaining -= 1;
        if (remaining === 0) {
            return value;
        }
    }
}`,pythonCode:`def solve(inorder, k):
    remaining = k
    for value in inorder:
        remaining -= 1
        if remaining == 0:
            return value`,englishPseudocode:{javascript:`FUNCTION select a visit by rank
    Start with the required number of visits
    For each value in inorder:
        Count this visit
        When none remain, return the current value`,python:`FUNCTION select a visit by rank
    Start with the required number of visits
    For each value in inorder:
        Count this visit
        When none remain, return the current value`},walkthrough:`1. For [2,5,8] with rank 2, visiting 2 leaves one visit.
2. Visiting 5 leaves zero.
3. Return 5.`,pythonWalkthrough:`1. For [2,5,8] with rank 2, visiting 2 leaves one visit.
2. Visiting 5 leaves zero.
3. Return 5.`,explanation:"A stack or recursive generator can produce the same visit sequence without building an inorder array first.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"Requested one-based rank."},example:`inorder = [2, 5, 8]
k = 2
Output = 5`}],t=[{args:[[2,5,8],2],want:5},{args:[[3],1],want:3}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
