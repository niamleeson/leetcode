const t=`The root is worth 4 and its two leaves are worth 2 and 3. Adjacent nodes cannot both be taken. Give the best total when taking the root, then when skipping it.

Supply the values of a root and its two leaf children. Return [take root, skip root]. It is legal to skip all nodes.

**Examples**

\`\`\`text
root = 4
left = 2
right = 3
Output = [4, 5]
\`\`\`

\`\`\`text
root = 6
left = -2
right = 1
Output = [6, 1]
\`\`\``,e=[{title:"Take a parent or its children",intuition:"Taking the root rules out both leaves. Skipping it lets each leaf be chosen independently.",approach:"Compare taking the root alone with taking eligible nodes from both child subtrees.",hints:["When the root is taken, are either of its children legal?"],code:`function solve(root, left, right) {
    return [root, Math.max(0, left) + Math.max(0, right)];
}`,pythonCode:`def solve(root, left, right):
    return [root, max(0, left) + max(0, right)]`,englishPseudocode:{javascript:`FUNCTION take a parent or its children
    When taking the root, keep its value and skip the two children
    When skipping the root, take each leaf that improves the total
    Return the take and skip totals in that order`,python:`FUNCTION take a parent or its children
    When taking the root, keep its value and skip the two children
    When skipping the root, take each leaf that improves the total
    Return the take and skip totals in that order`},walkthrough:`Root 4 with leaves 2 and 3.
Taking the root earns 4.
Skipping it admits both leaves for 2 + 3 = 5.
Return [4,5].`,pythonWalkthrough:`Root 4 with leaves 2 and 3.
Taking the root earns 4.
Skipping it admits both leaves for 2 + 3 = 5.
Return [4,5].`,explanation:"The restriction acts across each parent-child edge, so children can be combined when the parent is skipped.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`root = 4
left = 2
right = 3
Output = [4, 5]`}],n=[{args:[4,2,3],want:[4,5]},{args:[6,-2,1],want:[6,1]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
