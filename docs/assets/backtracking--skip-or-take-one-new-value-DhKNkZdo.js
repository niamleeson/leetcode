const e=`Given a selected prefix and a new value, return the two finished selections with the skip branch first.

**Examples**

\`\`\`text
prefix = [2]
value = 4
Output = [[2], [2, 4]]
\`\`\`

\`\`\`text
prefix = []
value = 3
Output = [[], [3]]
\`\`\``,n=[{title:"Skip or take one new value",intuition:"Skipping preserves the prefix. Taking extends it in exactly one place.",approach:"Build one independent answer for each choice about the new value.",hints:["What stays when the new value is skipped?"],code:`function solve(prefix, value) {
    return [[...prefix], [...prefix, value]];
}`,pythonCode:`def solve(prefix, value):
    return [prefix.copy(), prefix + [value]]`,englishPseudocode:{javascript:`FUNCTION skip or take one new value
    Save the prefix as the skip answer
    Extend another copy with the new value as the take answer
    Return both answers in skip-then-take order`,python:`FUNCTION skip or take one new value
    Save the prefix as the skip answer
    Extend another copy with the new value as the take answer
    Return both answers in skip-then-take order`},walkthrough:`Prefix [2], new value 4.
Skip gives [2].
Take gives [2,4].
Return [[2],[2,4]].`,pythonWalkthrough:`Prefix [2], new value 4.
Skip gives [2].
Take gives [2,4].
Return [[2],[2,4]].`,explanation:"Applying the same two-way decision at the next position produces the next level of a subset search.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"length of the prefix"},example:`prefix = [2]
value = 4
Output = [[2], [2, 4]]`}],t=[{args:[[2],4],want:[[2],[2,4]]},{args:[[],3],want:[[],[3]]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
