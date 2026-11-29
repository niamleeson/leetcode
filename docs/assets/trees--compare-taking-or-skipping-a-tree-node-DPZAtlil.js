const e=`Each child gives [best when skipped,best when taken]. Given a parent value and both child summaries, return the same summary for the parent. Adjacent nodes cannot both be taken.

**Examples**

\`\`\`text
value = 4
left = [0, 3]
right = [0, 2]
Output = [5, 4]
\`\`\`

\`\`\`text
value = 3
left = [0, 0]
right = [0, 0]
Output = [0, 3]
\`\`\``,t=[{title:"Compare taking or skipping a tree node",intuition:"The parent decision restricts only its immediate children.",approach:"Calculate one total for each possible decision at the parent.",hints:["Keep both outcomes because the grandparent may forbid taking this node."],code:`function solve(value, left, right) {
    let skip = Math.max(left[0], left[1]) + Math.max(right[0], right[1]);
    let take = (value + left[0]) + right[0];
    return [skip, take];
}`,pythonCode:`def solve(value, left, right):
    skip = max(left[0],left[1]) + max(right[0],right[1])
    take = value + left[0] + right[0]
    return [skip,take]`,englishPseudocode:{javascript:`FUNCTION combine two robbery summaries
    If skipping the parent, choose each child’s better outcome independently
    If taking the parent, require both children to be skipped
    Return both totals for the next ancestor`,python:`FUNCTION combine two robbery summaries
    If skipping the parent, choose each child’s better outcome independently
    If taking the parent, require both children to be skipped
    Return both totals for the next ancestor`},walkthrough:`1. For value 4, left [0,3], right [0,2], skipping gives 3 + 2 = 5.
2. Taking gives 4 + 0 + 0 = 4.
3. Return [5,4].`,pythonWalkthrough:`1. For value 4, left [0,3], right [0,2], skipping gives 3 + 2 = 5.
2. Taking gives 4 + 0 + 0 = 4.
3. Return [5,4].`,explanation:"At the tree root either decision is allowed, so select the better final total.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 4
left = [0, 3]
right = [0, 2]
Output = [5, 4]`}],n=[{args:[4,[0,3],[0,2]],want:[5,4]},{args:[3,[0,0],[0,0]],want:[0,3]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
