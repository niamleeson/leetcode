const e=`Given distinct [key, frequency] pairs, return the keys whose frequency equals target, preserving their input order.

**Examples**

\`\`\`text
pairs = [[7, 2], [5, 1], [3, 2]]
target = 2
Output = [7, 3]
\`\`\`

\`\`\`text
pairs = [[8, 3]]
target = 1
Output = []
\`\`\``,t=[{title:"Collect keys in a frequency bucket",intuition:"Grouping by frequency reverses the usual lookup. The count chooses a bucket and that bucket holds the keys.",approach:"Start an empty bucket for the requested frequency. Return the collected keys.",hints:["Check the second field and collect the first."],code:`function solve(pairs, target) {
    const bucket = [];
    for (const [key, frequency] of pairs) {
        if (frequency === target) {
            bucket.push(key);
        }
    }
    return bucket;
}`,pythonCode:`def solve(pairs, target):
    bucket = []
    for key, frequency in pairs:
        if frequency == target:
            bucket.append(key)
    return bucket`,englishPseudocode:{javascript:`FUNCTION collect keys in a frequency bucket
    Start an empty bucket for the requested frequency
    For each key and frequency:
        When its frequency matches, put the key in the bucket
    Return the collected keys`,python:`FUNCTION collect keys in a frequency bucket
    Start an empty bucket for the requested frequency
    For each key and frequency:
        When its frequency matches, put the key in the bucket
    Return the collected keys`},walkthrough:`For frequency 2, pair [7, 2] puts 7 in the bucket.
Pair [5, 1] contributes nothing. Pair [3, 2] appends 3.
Return [7, 3].`,pythonWalkthrough:`For frequency 2, pair [7, 2] puts 7 in the bucket.
Pair [5, 1] contributes nothing. Pair [3, 2] appends 3.
Return [7, 3].`,explanation:"Reading frequency buckets from largest to smallest makes the most common keys available first.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"Number of distinct keys. Space includes the returned keys."},example:`pairs = [[7, 2], [5, 1], [3, 2]]
target = 2
Output = [7, 3]`}],n=[{args:[[[7,2],[5,1],[3,2]],2],want:[7,3]},{args:[[[8,3]],1],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
