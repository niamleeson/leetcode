const e=`A tiny hash set has three buckets. Each stores distinct keys and a key goes to its remainder modulo three. Given its buckets and one nonnegative key, insert that key only if absent. Return all buckets.

**Examples**

\`\`\`text
buckets = [[], [1], []]
key = 4
Output = [[], [1, 4], []]
\`\`\`

\`\`\`text
buckets = [[], [1, 4], []]
key = 4
Output = [[], [1, 4], []]
\`\`\`

\`\`\`text
buckets = [[], [], []]
key = 5
Output = [[], [], [5]]
\`\`\``,t=[{title:"Add a key to an occupied bucket",intuition:"The hash address locates candidates. Equality of the original keys decides whether an insertion is a duplicate.",approach:"Visit only the assigned bucket and append the key exactly once.",hints:["Meeting a different key in this bucket is not the end of the search."],code:`function solve(buckets, key) {
    let bucket = buckets[key % 3];
    for (const other of bucket) {
        if (other === key) {
            return buckets;
        }
    }
    bucket.push(key);
    return buckets;
}`,pythonCode:`def solve(buckets, key):
    bucket = buckets[key % 3]
    for other in bucket:
        if other == key:
            return buckets
    bucket.append(key)
    return buckets`,englishPseudocode:{javascript:`FUNCTION insert into a hash set
    Choose the bucket assigned to this key
    Inspect the full keys sharing this address
    If this exact key already exists, return the buckets immediately
    Otherwise append it to its bucket and return the buckets`,python:`FUNCTION insert into a hash set
    Choose the bucket assigned to this key
    Inspect the full keys sharing this address
    If this exact key already exists, return the buckets immediately
    Otherwise append it to its bucket and return the buckets`},walkthrough:`1. Insert 4 into [[],[1],[]]. The shared bucket address is 1.
2. The existing key 1 differs from 4, so both may occupy that bucket.
3. Return [[],[1,4],[]]. Inserting 4 again makes no change.`,pythonWalkthrough:`1. Insert 4 into [[],[1],[]]. The shared bucket address is 1.
2. The existing key 1 differs from 4, so both may occupy that bucket.
3. Return [[],[1,4],[]]. Inserting 4 again makes no change.`,explanation:"One bucket can hold several distinct keys. Repeated insertions of the same key must still leave just one copy.",timeComplexity:"O(B + 1)",spaceComplexity:"O(1)",variables:{B:"Number of keys in the chosen bucket before insertion; array append time is amortized."},example:`buckets = [[], [1], []]
key = 4
Output = [[], [1, 4], []]`}],n=[{args:[[[],[1],[]],4],want:[[],[1,4],[]]},{args:[[[],[1,4],[]],4],want:[[],[1,4],[]]},{args:[[[],[],[]],5],want:[[],[],[5]]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
