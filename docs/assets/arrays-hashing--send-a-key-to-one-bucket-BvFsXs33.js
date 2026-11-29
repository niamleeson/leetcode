const e=`A tiny hash table has a positive number of buckets numbered from zero. Assign a nonnegative integer key to a bucket by wrapping around after the last bucket. Return the bucket number.

**Examples**

\`\`\`text
key = 4
buckets = 3
Output = 1
\`\`\`

\`\`\`text
key = 1
buckets = 3
Output = 1
\`\`\`

\`\`\`text
key = 3
buckets = 3
Output = 0
\`\`\``,t=[{title:"Send a key to one bucket",intuition:"A bucket number identifies a small group to search. Different keys may arrive at the same bucket.",approach:"Use the remainder after complete cycles of the bucket count.",hints:["Keys one full cycle apart share a bucket."],code:`function solve(key, buckets) {
    return key % buckets;
}`,pythonCode:`def solve(key, buckets):
    return key % buckets`,englishPseudocode:{javascript:`FUNCTION choose the bucket for a key
    Count through the bucket numbers in a repeating cycle
    Return the position reached by the key`,python:`FUNCTION choose the bucket for a key
    Count through the bucket numbers in a repeating cycle
    Return the position reached by the key`},walkthrough:`1. Three buckets cycle through 0, 1, 2.
2. Key 4 completes one cycle and advances one more position.
3. Return 1.`,pythonWalkthrough:`1. Three buckets cycle through 0, 1, 2.
2. Key 4 completes one cycle and advances one more position.
3. Return 1.`,explanation:"Keys 1 and 4 both go to bucket 1 in a three-bucket table. Their original keys still distinguish them inside that bucket.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`key = 4
buckets = 3
Output = 1`}],n=[{args:[4,3],want:1},{args:[1,3],want:1},{args:[3,3],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
