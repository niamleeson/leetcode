const e=`A BST node inherits an exclusive lower and upper bound from its ancestors. Given finite lower, value and upper, decide whether the value fits.

**Examples**

\`\`\`text
lower = 5
value = 12
upper = 10
Output = false
\`\`\`

\`\`\`text
lower = 5
value = 7
upper = 10
Output = true
\`\`\`

\`\`\`text
lower = 5
value = 5
upper = 10
Output = false
\`\`\``,t=[{title:"Respect both inherited bounds",intuition:"Every ancestor on the search path can constrain a descendant.",approach:"Require the value to lie strictly inside the inherited interval.",hints:["A valid parent-child comparison can still violate a grandparent’s bound."],code:`function solve(lower, value, upper) {
    return lower < value && value < upper;
}`,pythonCode:`def solve(lower, value, upper):
    return lower < value and value < upper`,englishPseudocode:{javascript:`FUNCTION test an inherited BST range
    Verify that the value is strictly above the lower bound
    Also require it to be strictly below the upper bound
    Return whether both constraints hold`,python:`FUNCTION test an inherited BST range
    Verify that the value is strictly above the lower bound
    Also require it to be strictly below the upper bound
    Return whether both constraints hold`},walkthrough:`1. Suppose 10 is an ancestor and we are in its left subtree beneath 5.
2. Value 12 exceeds 5 but also exceeds inherited upper bound 10.
3. For bounds (5,10), return false.`,pythonWalkthrough:`1. Suppose 10 is an ancestor and we are in its left subtree beneath 5.
2. Value 12 exceeds 5 but also exceeds inherited upper bound 10.
3. For bounds (5,10), return false.`,explanation:"Passing left tightens the upper bound to the current node; passing right tightens the lower bound.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lower = 5
value = 12
upper = 10
Output = false`}],n=[{args:[5,12,10],want:!1},{args:[5,7,10],want:!0},{args:[5,5,10],want:!1}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
