const e=`before[h] is the chance of exactly h heads so far. One new independent coin lands heads with probability p. Return the expanded distribution. before is nonempty and describes a valid probability distribution.

**Examples**

\`\`\`text
before = [0.5, 0.5]
p = 0.5
Output = [0.25, 0.5, 0.25]
\`\`\`

\`\`\`text
before = [1]
p = 0
Output = [1, 0]
\`\`\``,t=[{title:"Update the head-count probabilities for one more coin",intuition:"Every existing outcome sends some probability to its old head count on tails and to the next count on heads.",hints:["Can two different earlier counts contribute to the same new count?"],approach:"Distribute each old probability into two new entries; add together shares reaching the same entry.",code:`function solve(before, p) {
    const after = Array(before.length + 1).fill(0);
    for (let h = 0; h < before.length; h++) {
        after[h] += before[h] * (1 - p);
        after[h + 1] += before[h] * p;
    }
    return after;
}`,pythonCode:`def solve(before, p):
    after = [0] * (len(before) + 1)
    for h, chance in enumerate(before):
        after[h] += chance * (1 - p)
        after[h + 1] += chance * p
    return after`,walkthrough:`Start with [0.5, 0.5] and p = 0.5. From zero heads, put 0.25 in slots 0 and 1.
From one head, put 0.25 in slots 1 and 2. Return [0.25, 0.5, 0.25].`,pythonWalkthrough:`Start with [0.5, 0.5] and p = 0.5. From zero heads, put 0.25 in slots 0 and 1.
From one head, put 0.25 in slots 1 and 2. Return [0.25, 0.5, 0.25].`,explanation:"The shares landing in a slot come from mutually exclusive previous outcomes. A fresh array prevents new outcomes being processed twice.",timeComplexity:"O(H)",spaceComplexity:"O(H)",variables:{H:"number of old head-count slots"},englishPseudocode:{javascript:`FUNCTION update the head-count probabilities for one more coin
    Start a new distribution with room for one extra head
    For each old head count:
        Add its tails share to the same count
        Add its heads share to the next count
    Return all new counts and their probabilities in order`,python:`FUNCTION update the head-count probabilities for one more coin
    Start a new distribution with room for one extra head
    For each old head count:
        Add its tails share to the same count
        Add its heads share to the next count
    Return all new counts and their probabilities in order`},example:`before = [0.5, 0.5]
p = 0.5
Output = [0.25, 0.5, 0.25]`}],n=[{args:[[.5,.5],.5],want:[.25,.5,.25]},{args:[[1],0],want:[1,0]},{args:[[0,1],1],want:[0,0,1]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
