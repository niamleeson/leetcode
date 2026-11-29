const e=`A hash table bucket contains distinct [integer key, integer value] pairs. Return the value for target or −1 if the key is absent. Stored values are nonnegative.

**Examples**

\`\`\`text
pairs = [[2, 40], [7, 90]]
target = 7
Output = 90
\`\`\`

\`\`\`text
pairs = [[7, 0]]
target = 2
Output = -1
\`\`\``,t=[{title:"Search one collision bucket",intuition:"Different keys may land in the same bucket. Compare the original keys to choose the right pair.",approach:"Visit each key and value in the shared bucket. Return minus one after exhausting the bucket.",hints:["A bucket address narrows the search. Which field identifies the entry?"],code:`function solve(pairs, target) {
    for (const [key, value] of pairs) {
        if (key === target) {
            return value;
        }
    }
    return -1;
}`,pythonCode:`def solve(pairs, target):
    for key, value in pairs:
        if key == target:
            return value
    return -1`,englishPseudocode:{javascript:`FUNCTION search one collision bucket
    Visit each key and value in the shared bucket
        If its key matches the target, return its value
    Return minus one after exhausting the bucket`,python:`FUNCTION search one collision bucket
    Visit each key and value in the shared bucket
        If its key matches the target, return its value
    Return minus one after exhausting the bucket`},walkthrough:`The bucket starts with [2, 40]. Its key 2 differs from target 7.
The next pair is [7, 90]. Its key matches.
Return 90.`,pythonWalkthrough:`The bucket starts with [2, 40]. Its key 2 differs from target 7.
The next pair is [7, 90]. Its key matches.
Return 90.`,explanation:"A lookup remains correct even when the hash function gives two different keys the same bucket address.",timeComplexity:"O(B)",spaceComplexity:"O(1)",variables:{B:"Number of stored pairs in this bucket."},example:`pairs = [[2, 40], [7, 90]]
target = 7
Output = 90`}],n=[{args:[[[2,40],[7,90]],7],want:90},{args:[[[7,0]],2],want:-1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
