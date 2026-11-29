const e=`buckets[f] lists keys with frequency f from oldest to newest. The supplied key belongs to a valid bucket f, and bucket f+1 exists. Move it to the newest end of its next bucket. Return the buckets.

**Examples**

\`\`\`text
buckets = [[], ["A", "B"], ["C"]]
key = "A"
f = 1
Output = [[], ["B"], ["C", "A"]]
\`\`\`

\`\`\`text
buckets = [[], ["X"], []]
key = "X"
f = 1
Output = [[], [], ["X"]]
\`\`\``,t=[{title:"Move a key into its next frequency group",intuition:"A hit changes the key’s frequency by exactly one and makes it newest at that frequency.",approach:"Remove the key from its old group, then append to the neighboring higher-frequency group.",hints:["Which group should lose one member and which should gain one?"],code:`function solve(buckets, key, f) {
    let older = [];
    for (const other of buckets[f]) {
        if (other !== key) {
            older.push(other);
        }
    }
    buckets[f] = older;
    buckets[f + 1].push(key);
    return buckets;
}`,pythonCode:`def solve(buckets, key, f):
    older = []
    for other in buckets[f]:
        if other != key:
            older.append(other)
    buckets[f] = older
    buckets[f+1].append(key)
    return buckets`,englishPseudocode:{javascript:`FUNCTION promote a cache key
    Keep all other members of its old frequency group in their existing order
    Replace the old group with those survivors
    Append the accessed key at the newest end of the next group
    Return all groups`,python:`FUNCTION promote a cache key
    Keep all other members of its old frequency group in their existing order
    Replace the old group with those survivors
    Append the accessed key at the newest end of the next group
    Return all groups`},walkthrough:`1. Start with [[],[A,B],[C]]. Access A in group 1.
2. Group 1 keeps B. Group 2 contains C and appends A.
3. Return [[],[B],[C,A]].`,pythonWalkthrough:`1. Start with [[],[A,B],[C]]. Access A in group 1.
2. Group 1 keeps B. Group 2 contains C and appends A.
3. Return [[],[B],[C,A]].`,explanation:"When the smallest nonempty group empties during a promotion, its moving key guarantees that the next frequency group is occupied.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of keys in the old frequency group."},example:`buckets = [[], ["A", "B"], ["C"]]
key = "A"
f = 1
Output = [[], ["B"], ["C", "A"]]`}],n=[{args:[[[],["A","B"],["C"]],"A",1],want:[[],["B"],["C","A"]]},{args:[[[],["X"],[]],"X",1],want:[[],[],["X"]]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
