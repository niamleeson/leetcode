const t=`Given a BST root and two existing target keys, return "left" or "right" if both searches continue into that one branch. Otherwise return "here".

**Examples**

\`\`\`text
root = 6
a = 2
b = 8
Output = "here"
\`\`\`

\`\`\`text
root = 6
a = 2
b = 4
Output = "left"
\`\`\`

\`\`\`text
root = 6
a = 6
b = 8
Output = "here"
\`\`\``,e=[{title:"Find where two search paths separate",intuition:"As long as both keys choose the same child, a deeper common ancestor exists.",approach:"Compare the full target interval with the root value.",hints:["A target equal to the root also ends the shared descent."],code:`function solve(root, a, b) {
    if (Math.max(a, b) < root) {
        return "left";
    }
    if (Math.min(a, b) > root) {
        return "right";
    }
    return "here";
}`,pythonCode:`def solve(root, a, b):
    if max(a,b) < root:
        return "left"
    if min(a,b) > root:
        return "right"
    return "here"`,englishPseudocode:{javascript:`FUNCTION compare two routes
    If even the larger target is smaller than the root, descend left
    If even the smaller target is larger than the root, descend right
    Otherwise return the root as the split point`,python:`FUNCTION compare two routes
    If even the larger target is smaller than the root, descend left
    If even the smaller target is larger than the root, descend right
    Otherwise return the root as the split point`},walkthrough:`1. At root 6, targets 2 and 8 lie on opposite sides.
2. Neither branch can contain both.
3. Return here.`,pythonWalkthrough:`1. At root 6, targets 2 and 8 lie on opposite sides.
2. Neither branch can contain both.
3. Return here.`,explanation:"The first split, or a root that equals one target, is the lowest common ancestor in a BST.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`root = 6
a = 2
b = 8
Output = "here"`}],n=[{args:[6,2,8],want:"here"},{args:[6,2,4],want:"left"},{args:[6,6,8],want:"here"}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
