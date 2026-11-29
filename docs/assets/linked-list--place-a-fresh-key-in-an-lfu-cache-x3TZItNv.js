const e=`After any required eviction, bucketOne lists the frequency-one keys in oldest-first order. A fresh key enters with one use. Return [new minimum,updated frequency-one bucket].

**Examples**

\`\`\`text
bucketOne = []
key = "k"
Output = [1, ["k"]]
\`\`\`

\`\`\`text
bucketOne = ["a"]
key = "k"
Output = [1, ["a", "k"]]
\`\`\``,n=[{title:"Place a fresh key in an LFU cache",intuition:"A newly inserted key has the lowest possible positive frequency and is the most recent among keys with that frequency.",approach:"Append it at the newest end of frequency one and reset the minimum.",hints:["At which end of its bucket should a brand-new key enter?"],code:`function solve(bucketOne, key) {
    return [1, [...bucketOne, key]];
}`,pythonCode:`def solve(bucketOne, key):
    return [1, bucketOne + [key]]`,englishPseudocode:{javascript:`FUNCTION place a fresh key in an LFU cache
    Place the new key after all older frequency-one keys
    Set the cache minimum to one
    Return the minimum and updated bucket`,python:`FUNCTION place a fresh key in an LFU cache
    Place the new key after all older frequency-one keys
    Set the cache minimum to one
    Return the minimum and updated bucket`},walkthrough:`1. The eviction left bucket one empty; keys in higher buckets can remain. Insert k.
2. The new frequency-one bucket is [k], so its frequency is now the minimum.
3. Return [1,["k"]].`,pythonWalkthrough:`1. The eviction left bucket one empty; keys in higher buckets can remain. Insert k.
2. The new frequency-one bucket is [k], so its frequency is now the minimum.
3. Return [1,["k"]].`,explanation:"Insertion can lower the minimum just after a promotion or eviction raised it.",timeComplexity:"O(B)",spaceComplexity:"O(B)",variables:{B:"size of the returned frequency-one bucket"},example:`bucketOne = []
key = "k"
Output = [1, ["k"]]`}],t=[{args:[[],"k"],want:[1,["k"]]},{args:[["a"],"k"],want:[1,["a","k"]]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
