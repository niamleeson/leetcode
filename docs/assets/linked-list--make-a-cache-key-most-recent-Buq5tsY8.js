const e=`The list is ordered from least to most recent and contains distinct keys. After accessing a key already present, return the updated ordering.

**Examples**

\`\`\`text
keys = ["A", "B", "C"]
key = "B"
Output = ["A", "C", "B"]
\`\`\`

\`\`\`text
keys = ["A"]
key = "A"
Output = ["A"]
\`\`\``,t=[{title:"Make a cache key most recent",intuition:"The accessed key gets a new recency, while the relative age of every other key stays the same.",approach:"Remove the key from its old position and append it after all older keys.",hints:["Which key should be evicted next after this hit?"],code:`function solve(keys, key) {
    let order = [];
    for (const other of keys) {
        if (other !== key) {
            order.push(other);
        }
    }
    order.push(key);
    return order;
}`,pythonCode:`def solve(keys, key):
    order = []
    for other in keys:
        if other != key:
            order.append(other)
    order.append(key)
    return order`,englishPseudocode:{javascript:`FUNCTION record one cache hit
    Copy the unaffected keys in their original order
    Place the accessed key at the most recent end
    Return the new order`,python:`FUNCTION record one cache hit
    Copy the unaffected keys in their original order
    Place the accessed key at the most recent end
    Return the new order`},walkthrough:`1. Access B in [A,B,C]. A and C keep their order.
2. Move B to the newest position.
3. Return [A,C,B].`,pythonWalkthrough:`1. Access B in [A,B,C]. A and C keep their order.
2. Move B to the newest position.
3. Return [A,C,B].`,explanation:"This array simulation makes the policy visible. A key-to-node map with a doubly linked list performs the same update in constant time.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of input elements."},example:`keys = ["A", "B", "C"]
key = "B"
Output = ["A", "C", "B"]`}],n=[{args:[["A","B","C"],"B"],want:["A","C","B"]},{args:[["A"],"A"],want:["A"]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
