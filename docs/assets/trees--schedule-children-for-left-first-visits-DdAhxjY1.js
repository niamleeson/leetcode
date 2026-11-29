const t=`A stack stores pending node labels from bottom to top. The current root was just popped and visited. Given its child labels or null, return the stack after scheduling the children so that its left child is visited next.

**Examples**

\`\`\`text
stack = ["C"]
left = "D"
right = "E"
Output = ["C", "E", "D"]
\`\`\`

\`\`\`text
stack = []
left = null
right = "E"
Output = ["E"]
\`\`\``,e=[{title:"Schedule children for left-first visits",intuition:"The last child added is the first removed. Older pending work stays underneath both children.",approach:"Place the later right subtree on the stack before the earlier left subtree.",hints:["Which child belongs on the top after both have been pushed?"],code:`function solve(stack, left, right) {
    if (right !== null) stack.push(right);
    if (left !== null) stack.push(left);
    return stack;
}`,pythonCode:`def solve(stack, left, right):
    if right is not None:
        stack.append(right)
    if left is not None:
        stack.append(left)
    return stack`,englishPseudocode:{javascript:`FUNCTION schedule children for left-first visits
    When a right child exists, place it on top of the old work
    When a left child exists, place it above the right child
    Return the updated stack`,python:`FUNCTION schedule children for left-first visits
    When a right child exists, place it on top of the old work
    When a left child exists, place it above the right child
    Return the updated stack`},walkthrough:`1. Stack [C] remains after visiting B. B has children D and E.
2. Put E above C, then D above E.
3. Return [C,E,D]. D is visited before E; C is still waiting.`,pythonWalkthrough:`1. Stack [C] remains after visiting B. B has children D and E.
2. Put E above C, then D above E.
3. Return [C,E,D]. D is visited before E; C is still waiting.`,explanation:"Applying this rule after every pop, including pops below the root, performs a complete preorder walk.",timeComplexity:"O(1)",spaceComplexity:"O(1) extra",variables:{},example:`stack = ["C"]
left = "D"
right = "E"
Output = ["C", "E", "D"]`}],n=[{args:[["C"],"D","E"],want:["C","E","D"]},{args:[[],null,"E"],want:["E"]},{args:[["C"],null,null],want:["C"]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
