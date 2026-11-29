const e=`A nonempty array has n entries. Equal values occupy separate positions. Given one-based rank k counting from the largest, return its zero-based position counting from the smallest. Assume 1 ≤ k ≤ n.

**Examples**

\`\`\`text
n = 5
k = 3
Output = 2
\`\`\`

\`\`\`text
n = 4
k = 1
Output = 3
\`\`\``,n=[{title:"Locate a descending rank in ascending order",intuition:"The largest item occupies the final sorted slot. Each additional rank moves one place left.",approach:"Count k slots back from the position just past the ascending order.",hints:["Where does rank one land?"],code:`function solve(n, k) {
    return n - k;
}`,pythonCode:`def solve(n, k):
    return n - k`,englishPseudocode:{javascript:`FUNCTION locate a descending rank in ascending order
    Start just after the sorted array
    Move left once per rank counted from the largest
    Return the resulting index`,python:`FUNCTION locate a descending rank in ascending order
    Start just after the sorted array
    Move left once per rank counted from the largest
    Return the resulting index`},walkthrough:`1. Five sorted entries occupy indices 0 through 4. The largest is at 4.
2. For the third largest, move two more slots left to 2.
3. Return 2.`,pythonWalkthrough:`1. Five sorted entries occupy indices 0 through 4. The largest is at 4.
2. For the third largest, move two more slots left to 2.
3. Return 2.`,explanation:"Quickselect searches for this index even though it never sorts the entire array.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 5
k = 3
Output = 2`}],t=[{args:[5,3],want:2},{args:[4,1],want:3},{args:[3,3],want:0}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
