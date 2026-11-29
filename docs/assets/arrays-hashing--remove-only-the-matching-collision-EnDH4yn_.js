const e=`One bucket of a hash set stores distinct integer keys. Remove the given key if present, without removing any other key in the bucket. Return the surviving keys in their original order.

**Examples**

\`\`\`text
bucket = [1, 4]
key = 1
Output = [4]
\`\`\`

\`\`\`text
bucket = [1, 4]
key = 7
Output = [1, 4]
\`\`\`

\`\`\`text
bucket = [4]
key = 4
Output = []
\`\`\``,t=[{title:"Remove only the matching collision",intuition:"Sharing an address does not make two keys equal.",approach:"Compare the full key at each entry and keep every different one.",hints:["Deleting the whole bucket would also delete its neighbors."],code:`function solve(bucket, key) {
    let kept = [];
    for (const other of bucket) {
        if (other !== key) {
            kept.push(other);
        }
    }
    return kept;
}`,pythonCode:`def solve(bucket, key):
    kept = []
    for other in bucket:
        if other != key:
            kept.append(other)
    return kept`,englishPseudocode:{javascript:`FUNCTION remove a key from its collision bucket
    Start with an empty list of survivors
    For each original key sharing the bucket:
        Keep it if it differs from the key being removed
    Return the surviving keys`,python:`FUNCTION remove a key from its collision bucket
    Start with an empty list of survivors
    For each original key sharing the bucket:
        Keep it if it differs from the key being removed
    Return the surviving keys`},walkthrough:`1. Keys 1 and 4 share a bucket. Remove key 1.
2. Skip 1 and keep 4.
3. Return [4]. A future lookup of 4 must still succeed.`,pythonWalkthrough:`1. Keys 1 and 4 share a bucket. Remove key 1.
2. Skip 1 and keep 4.
3. Return [4]. A future lookup of 4 must still succeed.`,explanation:"A set can search, append, or remove inside the chosen bucket while all other buckets stay untouched.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of keys in this bucket."},example:`bucket = [1, 4]
key = 1
Output = [4]`}],n=[{args:[[1,4],1],want:[4]},{args:[[1,4],7],want:[1,4]},{args:[[4],4],want:[]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
