const e=`Given a root value, the number of surviving children (0, 1, or 2), and a target, return true when the root must now be deleted.

**Examples**

\`\`\`text
value = 2
surviving = 0
target = 2
Output = true
\`\`\`

\`\`\`text
value = 2
surviving = 1
target = 2
Output = false
\`\`\`

\`\`\`text
value = 3
surviving = 0
target = 2
Output = false
\`\`\``,t=[{title:"Prune a parent after visiting its children",intuition:"A parent can become a leaf only after its children have been processed.",approach:"Apply the leaf and value checks after processing both branches.",hints:["Use the number of surviving children, not the original number."],code:`function solve(value, surviving, target) {
    return surviving === 0 && value === target;
}`,pythonCode:`def solve(value, surviving, target):
    return surviving == 0 and value == target`,englishPseudocode:{javascript:`FUNCTION decide whether a visited parent survives
    Check whether pruning left the parent with no children
    Also require that its value equals the deletion target
    Return the decision`,python:`FUNCTION decide whether a visited parent survives
    Check whether pruning left the parent with no children
    Also require that its value equals the deletion target
    Return the decision`},walkthrough:`1. A parent with value 2 began with one child that has just been removed.
2. Its surviving count is now zero and the target is 2.
3. Return true.`,pythonWalkthrough:`1. A parent with value 2 began with one child that has just been removed.
2. Its surviving count is now zero and the target is 2.
3. Return true.`,explanation:"Returning a missing child to the previous stack frame naturally allows a cascade of deletions.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 2
surviving = 0
target = 2
Output = true`}],n=[{args:[2,0,2],want:!0},{args:[2,1,2],want:!1},{args:[3,0,2],want:!1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
