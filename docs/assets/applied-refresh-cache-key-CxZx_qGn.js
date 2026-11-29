const e=`A nonempty list of distinct cache keys runs from oldest to newest access. An existing key is read. Return the new order, keeping all other keys in their previous relative order.

**Examples**

\`\`\`text
keys = ["red", "blue", "gold"]
read = "blue"
Output = ["red", "gold", "blue"]
\`\`\`

\`\`\`text
keys = ["x"]
read = "x"
Output = ["x"]
\`\`\``,t=[{title:"Refresh a key’s recency",intuition:"Reading an entry makes it the newest. Other entries have not moved relative to one another.",approach:"Make a new list with every key except the one just read, keeping their order. Place the key just read at the newest end. Return the updated order.",hints:["Move the key once, so its old position must disappear."],code:`function solve(keys, read) {
    const order = keys.filter(key => key !== read);
    order.push(read);
    return order;
}`,pythonCode:`def solve(keys, read):
    order = [key for key in keys if key != read]
    order.append(read)
    return order`,englishPseudocode:{javascript:`FUNCTION Refresh a key’s recency with keys, read
    Make a new list with every key except the one just read, keeping their order.
    Place the key just read at the newest end.
    Return the updated order.`,python:`FUNCTION Refresh a key’s recency with keys, read
    Make a new list with every key except the one just read, keeping their order.
    Place the key just read at the newest end.
    Return the updated order.`},walkthrough:`1. The original order is red, blue, gold.
2. Reading blue removes it from its old middle position, leaving red, gold.
3. Append blue as newest. Return ["red", "gold", "blue"].`,pythonWalkthrough:`1. The original order is red, blue, gold.
2. Reading blue removes it from its old middle position, leaving red, gold.
3. Append blue as newest. Return ["red", "gold", "blue"].`,explanation:"Exactly one key becomes newer than all its peers. Keeping an array makes this small implementation easy to trace.",timeComplexity:"O(N)",spaceComplexity:"O(N) including the output",variables:{N:"number of keys"},example:`keys = ["red", "blue", "gold"]
read = "blue"
Output = ["red", "gold", "blue"]`}],n=[{args:[["red","blue","gold"],"blue"],want:["red","gold","blue"]},{args:[["x"],"x"],want:["x"]},{args:[["a","b"],"b"],want:["a","b"]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
