const e=`Each nonnegative stored key is in the bucket selected by its remainder modulo the positive bucket count. Given nonnegative query keys, return one Boolean per query indicating presence.

**Examples**

\`\`\`text
buckets = [[0, 4], [1]]
queries = [4, 2, 1]
Output = [true, false, true]
\`\`\`

\`\`\`text
buckets = [[]]
queries = []
Output = []
\`\`\``,t=[{title:"Answer a batch of hash membership queries",intuition:"A collision only requires searching the chosen bucket.",approach:"For each query key. Return the answers in query order.",hints:["May you mark a key as present just because its bucket is nonempty?"],code:`function solve(buckets, queries) {
    return queries.map(key => buckets[key % buckets.length].includes(key));
}`,pythonCode:`def solve(buckets, queries):
    return [key in buckets[key % len(buckets)] for key in queries]`,englishPseudocode:{javascript:`FUNCTION answer a batch of hash membership queries
    For each query key:
        Locate its bucket by remainder
        Report whether that exact key occurs in the bucket
    Return the answers in query order`,python:`FUNCTION answer a batch of hash membership queries
    For each query key:
        Locate its bucket by remainder
        Report whether that exact key occurs in the bucket
    Return the answers in query order`},walkthrough:`1. Buckets are [[0, 4], [1]]. Key 4 maps to bucket 0 and is present.
2. Key 2 maps to bucket 0 but its contents are only 0 and 4. Key 1 is present in bucket 1.
3. Return [true, false, true].`,pythonWalkthrough:`1. Buckets are [[0, 4], [1]]. Key 4 maps to bucket 0 and is present.
2. Key 2 maps to bucket 0 but its contents are only 0 and 4. Key 1 is present in bucket 1.
3. Return [true, false, true].`,explanation:"One bucket can support several keys; its full contents decide membership.",timeComplexity:"O(Q (B + 1))",spaceComplexity:"O(Q)",variables:{Q:"number of queries and output answers",B:"largest bucket size"},example:`buckets = [[0, 4], [1]]
queries = [4, 2, 1]
Output = [true, false, true]`}],n=[{args:[[[0,4],[1]],[4,2,1]],want:[!0,!1,!0]},{args:[[[]],[]],want:[]},{args:[[[]],[3]],want:[!1]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
