const e=`A cache starts empty and holds at most cap distinct keys. Each access makes its key most recent, inserting it if absent. Evict the least recent key when full. Return the final keys from least to most recent. The capacity may be zero.

**Examples**

\`\`\`text
cap = 2
keys = ["a", "b", "a", "c"]
Output = ["a", "c"]
\`\`\`

\`\`\`text
cap = 0
keys = ["a"]
Output = []
\`\`\``,t=[{title:"Replay touches in a small LRU cache",intuition:"The oldest surviving access is always first in an order that updates on every hit.",approach:"Begin with an empty order of use. On each access: Move the key to the newest position, adding it if necessary. If capacity is exceeded, remove the oldest key. Return the surviving keys in order.",hints:["The oldest surviving access is always first in an order that updates on every hit."],code:`function solve(cap, keys) {
    const order = new Map();
    for (const key of keys) {
        order.delete(key);
        order.set(key, true);
        if (order.size > cap) order.delete(order.keys().next().value);
    }
    return [...order.keys()];
}`,pythonCode:`def solve(cap, keys):
    from collections import OrderedDict
    order = OrderedDict()
    for key in keys:
        order[key] = True
        order.move_to_end(key)
        if len(order) > cap:
            order.popitem(last=False)
    return list(order)`,englishPseudocode:{javascript:`FUNCTION Replay touches in a small LRU cache
    Begin with an empty order of use.
    On each access:
        Move the key to the newest position, adding it if necessary.
        If capacity is exceeded, remove the oldest key.
    Return the surviving keys in order.`,python:`FUNCTION Replay touches in a small LRU cache
    Begin with an empty order of use.
    On each access:
        Move the key to the newest position, adding it if necessary.
        If capacity is exceeded, remove the oldest key.
    Return the surviving keys in order.`},walkthrough:`1. Access a then b. The order is [a,b].
2. Access a again, changing the order to [b,a].
3. Access c. Evict b, leaving [a,c].`,pythonWalkthrough:`1. Access a then b. The order is [a,b].
2. Access a again, changing the order to [b,a].
3. Access c. Evict b, leaving [a,c].`,explanation:"An ordered map gives each key one slot. Moving it to the end refreshes its age without duplicating it. Eviction restores the capacity limit.",timeComplexity:"O(N) expected",spaceComplexity:"O(C)",variables:{N:"number of accesses",C:"capacity, with one transient extra entry"},example:`cap = 2
keys = ["a", "b", "a", "c"]
Output = ["a", "c"]`}],n=[{args:[2,["a","b","a","c"]],want:["a","c"]},{args:[0,["a"]],want:[]},{args:[3,["d","d","d","b"]],want:["d","b"]},{args:[1,["a","a","d","d","b","a","d","b","c","c","c"]],want:["c"]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
