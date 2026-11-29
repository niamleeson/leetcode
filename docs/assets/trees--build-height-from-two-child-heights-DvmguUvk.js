const t=`An empty tree has height zero. Given the two child heights of an existing root, return the height in nodes of the full tree.

**Examples**

\`\`\`text
left = 2
right = 4
Output = 5
\`\`\`

\`\`\`text
left = 0
right = 0
Output = 1
\`\`\``,e=[{title:"Build height from two child heights",intuition:"Any downward path from the root enters at most one child branch.",approach:"Add the current root to the larger child height.",hints:["A leaf has two height-zero children but height one."],code:`function solve(left, right) {
    return 1 + Math.max(left, right);
}`,pythonCode:`def solve(left, right):
    return 1 + max(left, right)`,englishPseudocode:{javascript:`FUNCTION compute a parent height
    Choose the taller child path
    Count the parent above that path
    Return the combined height`,python:`FUNCTION compute a parent height
    Choose the taller child path
    Count the parent above that path
    Return the combined height`},walkthrough:`1. Left height 2 and right height 4 give a longest child path of 4.
2. The parent contributes one node.
3. Return 5.`,pythonWalkthrough:`1. Left height 2 and right height 4 give a longest child path of 4.
2. The parent contributes one node.
3. Return 5.`,explanation:"The general recursion returns zero for an empty node and applies this calculation everywhere else.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
right = 4
Output = 5`}],n=[{args:[2,4],want:5},{args:[0,0],want:1}],h={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,h as default,t as descriptionMarkdown,e as solutions};
