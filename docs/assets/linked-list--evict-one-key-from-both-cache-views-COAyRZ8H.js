const e=`A full nonempty cache supplies its keys oldest first and a key-to-value dictionary. Keys are lowercase words. A missing fresh key is being inserted. Return [evicted key,new order,new dictionary]. This exercise models one event.

**Examples**

\`\`\`text
order = ["a", "b"]
values = {"a": 4, "b": 8}
fresh = "c"
value = 6
Output = ["a", ["b", "c"], {"b": 8, "c": 6}]
\`\`\`

\`\`\`text
order = ["x"]
values = {"x": 1}
fresh = "z"
value = 0
Output = ["x", ["z"], {"z": 0}]
\`\`\``,t=[{title:"Evict one key from both cache views",intuition:"The eviction order and the lookup table are two views of exactly the same live keys.",approach:"Remove the oldest key from both views, then insert the fresh key at the newest end.",hints:["Would an evicted key still be returned by a lookup if you changed only the recency order?"],code:`function solve(order, values, fresh, value) {
    const victim = order[0];
    delete values[victim];
    values[fresh] = value;
    return [victim, [...order.slice(1), fresh], values];
}`,pythonCode:`def solve(order, values, fresh, value):
    victim = order[0]
    del values[victim]
    values[fresh] = value
    return [victim, order[1:] + [fresh], values]`,englishPseudocode:{javascript:`FUNCTION evict one key from both cache views
    Identify the oldest key as the victim
    Remove it from the lookup and store the new key and value
    Drop the oldest key from the order and append the new key
    Return the victim and both updated views`,python:`FUNCTION evict one key from both cache views
    Identify the oldest key as the victim
    Remove it from the lookup and store the new key and value
    Drop the oldest key from the order and append the new key
    Return the victim and both updated views`},walkthrough:`1. Oldest-to-newest order is [a,b], with values a=4 and b=8. Insert c=6.
2. Evict a from both views. Keep b, then add c as newest.
3. Return ["a",["b","c"],{"b":8,"c":6}].`,pythonWalkthrough:`1. Oldest-to-newest order is [a,b], with values a=4 and b=8. Insert c=6.
2. Evict a from both views. Keep b, then add c as newest.
3. Return ["a",["b","c"],{"b":8,"c":6}].`,explanation:"The LRU implementation replaces this order array with the linked-list operations already practiced, so removing the victim and adding the newcomer are constant-time.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"number of cached keys whose recency order is copied"},example:`order = ["a", "b"]
values = {"a": 4, "b": 8}
fresh = "c"
value = 6
Output = ["a", ["b", "c"], {"b": 8, "c": 6}]`}],n=[{args:[["a","b"],{a:4,b:8},"c",6],want:["a",["b","c"],{b:8,c:6}]},{args:[["x"],{x:1},"z",0],want:["x",["z"],{z:0}]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
