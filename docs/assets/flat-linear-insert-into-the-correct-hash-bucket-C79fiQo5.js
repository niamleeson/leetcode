const e=`Each inner list is one collision bucket. A nonnegative integer key belongs to the bucket given by its remainder modulo the number of buckets. Return the updated bucket only, adding the key at the end if absent. The table has at least one bucket.

**Examples**

\`\`\`text
buckets = [[0, 2], [1]]
key = 4
Output = [0, 2, 4]
\`\`\`

\`\`\`text
buckets = [[0], [1]]
key = 1
Output = [1]
\`\`\``,t=[{title:"Insert into the correct hash bucket",intuition:"The hash locates the bucket while equality determines whether the key is new.",approach:"Find the bucket assigned to this key. Copy its stored keys. If this key is absent, append it. Return the updated bucket.",hints:["What if another key has the same remainder?"],code:`function solve(buckets, key) {
    const bucket = buckets[key % buckets.length].slice();
    if (!bucket.includes(key)) bucket.push(key);
    return bucket;
}`,pythonCode:`def solve(buckets, key):
    bucket = list(buckets[key % len(buckets)])
    if key not in bucket:
        bucket.append(key)
    return bucket`,englishPseudocode:{javascript:`FUNCTION insert into the correct hash bucket
    Find the bucket assigned to this key
    Copy its stored keys
    If this key is absent, append it
    Return the updated bucket`,python:`FUNCTION insert into the correct hash bucket
    Find the bucket assigned to this key
    Copy its stored keys
    If this key is absent, append it
    Return the updated bucket`},walkthrough:`1. For [[0, 2], [1]] insert 4. Its remainder modulo 2 is 0.
2. Search bucket [0, 2]. Neither key is 4, so append it.
3. Return [0, 2, 4].`,pythonWalkthrough:`1. For [[0, 2], [1]] insert 4. Its remainder modulo 2 is 0.
2. Search bucket [0, 2]. Neither key is 4, so append it.
3. Return [0, 2, 4].`,explanation:"Returning one bucket isolates collision handling without copying unrelated buckets.",timeComplexity:"O(B + 1)",spaceComplexity:"O(B + 1)",variables:{B:"number of keys originally in the selected bucket"},example:`buckets = [[0, 2], [1]]
key = 4
Output = [0, 2, 4]`}],n=[{args:[[[0,2],[1]],4],want:[0,2,4]},{args:[[[0],[1]],1],want:[1]},{args:[[[]],0],want:[0]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
