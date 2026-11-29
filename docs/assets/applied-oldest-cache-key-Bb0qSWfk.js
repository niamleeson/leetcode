const e='A nonempty list of distinct cache keys is already arranged from the oldest use to the newest. Return the key that would be evicted first under least-recently-used eviction.\n\n**Examples**\n\n```text\nkeys = ["red", "blue"]\nOutput = "red"\n```\n\n```text\nkeys = ["x"]\nOutput = "x"\n```',t=[{title:"Name the least recently used key",intuition:"The least recently used entry is the one waiting longest since its last access.",approach:"Return the oldest key in the supplied order.",hints:["The cache order is already available."],code:`function solve(keys) {
    return keys[0];
}`,pythonCode:`def solve(keys):
    return keys[0]`,englishPseudocode:{javascript:`FUNCTION Name the least recently used key with keys
    Return the oldest key in the supplied order.`,python:`FUNCTION Name the least recently used key with keys
    Return the oldest key in the supplied order.`},walkthrough:`1. Red was used earlier than blue.
2. Red is the oldest entry, so return "red".`,pythonWalkthrough:`1. Red was used earlier than blue.
2. Red is the oldest entry, so return "red".`,explanation:"Maintaining the order gives eviction a fixed position to inspect.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`keys = ["red", "blue"]
Output = "red"`}],n=[{args:[["red","blue"]],want:"red"},{args:[["x"]],want:"x"}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
