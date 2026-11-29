const e=`Given a node value and the best downward gains from its left and right children (possibly negative), return [gain extendable to a parent,best path crossing this node].

**Examples**

\`\`\`text
value = 2
left = 4
right = 3
Output = [6, 9]
\`\`\`

\`\`\`text
value = -5
left = -2
right = -1
Output = [-5, -5]
\`\`\``,t=[{title:"Separate an extendable arm from a completed path",intuition:"A path can cross the node between two children or continue toward a parent, but a simple path cannot use three directions.",approach:"Compute one single-branch contribution and one two-branch complete candidate.",hints:["Which result would illegally fork if its parent extended it?"],code:`function solve(value, left, right) {
    left = Math.max(0, left);
    right = Math.max(0, right);
    let arm = value + Math.max(left, right);
    let crossing = (value + left) + right;
    return [arm, crossing];
}`,pythonCode:`def solve(value, left, right):
    left = max(0,left)
    right = max(0,right)
    arm = value + max(left,right)
    crossing = value + left + right
    return [arm,crossing]`,englishPseudocode:{javascript:`FUNCTION combine two path gains
    Drop each negative child gain
    For the upward arm, use the node and its better child
    For a path completed here, join the node and both gains
    Return the two distinct totals`,python:`FUNCTION combine two path gains
    Drop each negative child gain
    For the upward arm, use the node and its better child
    For a path completed here, join the node and both gains
    Return the two distinct totals`},walkthrough:`1. Node 2 has child gains 4 and 3. Both help.
2. An arm continued upward can take only one branch, giving 2 + 4 = 6.
3. A path completed here uses both, giving 4 + 2 + 3 = 9. Return [6,9].`,pythonWalkthrough:`1. Node 2 has child gains 4 and 3. Both help.
2. An arm continued upward can take only one branch, giving 2 + 4 = 6.
3. A path completed here uses both, giving 4 + 2 + 3 = 9. Return [6,9].`,explanation:"Compare completed candidates globally, while passing only extendable arms up the recursion.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 2
left = 4
right = 3
Output = [6, 9]`}],n=[{args:[2,4,3],want:[6,9]},{args:[-5,-2,-1],want:[-5,-5]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
