const e=`Suppose a min-heap already holds the k largest values seen. Given its root and an incoming value, return whether the incoming value strictly improves the retained values.

**Examples**

\`\`\`text
root = 5
incoming = 7
Output = true
\`\`\`

\`\`\`text
root = 5
incoming = 4
Output = false
\`\`\`

\`\`\`text
root = 5
incoming = 5
Output = false
\`\`\``,n=[{title:"Keep only values that can enter the top k",intuition:"The weakest winner is the cheapest one to remove when a stronger candidate arrives.",approach:"Compare the incoming value to the root of the bounded min-heap.",hints:["Which retained value determines the threshold to enter?"],code:`function solve(root, incoming) {
    return incoming > root;
}`,pythonCode:`def solve(root, incoming):
    return incoming > root`,englishPseudocode:{javascript:`FUNCTION test an incoming top-k candidate
    Compare the arriving value with the smallest retained winner
    Return true only if it can replace that winner with a larger value`,python:`FUNCTION test an incoming top-k candidate
    Compare the arriving value with the smallest retained winner
    Return true only if it can replace that winner with a larger value`},walkthrough:`1. The retained values have minimum 5.
2. An incoming 7 outranks 5 and can take its place.
3. Return true.`,pythonWalkthrough:`1. The retained values have minimum 5.
2. An incoming 7 outranks 5 and can take its place.
3. Return true.`,explanation:"Once the heap reaches size k, its root is the kth largest value among everything processed.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`root = 5
incoming = 7
Output = true`}],t=[{args:[5,7],want:!0},{args:[5,4],want:!1},{args:[5,5],want:!1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
