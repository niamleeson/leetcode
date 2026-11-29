const e=`Ship positive weights in order under a proposed capacity at least as large as each item. Return the number of loads, or zero for an empty list.

**Examples**

\`\`\`text
weights = [2, 3, 4]
capacity = 5
Output = 2
\`\`\`

\`\`\`text
weights = []
capacity = 5
Output = 0
\`\`\``,t=[{title:"Count loads under one capacity",intuition:"Taking the longest fitting prefix leaves as few items as possible for later loads.",approach:"Accumulate weights and start a new load only when required.",hints:["The next item must wait if it would exceed capacity."],code:`function solve(weights, capacity) {
    let loads = 0;
    let used = 0;
    for (const w of weights) {
        if (used === 0 || used + w > capacity) {
            loads += 1;
            used = 0;
        }
        used += w;
    }
    return loads;
}`,pythonCode:`def solve(weights, capacity):
    loads = 0
    used = 0
    for w in weights:
        if used == 0 or used + w > capacity:
            loads += 1
            used = 0
        used += w
    return loads`,englishPseudocode:{javascript:`FUNCTION pack ordered items
    Start without a load
    For each weight in order:
        Open a load if there is none yet or the weight cannot fit
        Place the weight on the current load
    Return how many loads were opened`,python:`FUNCTION pack ordered items
    Start without a load
    For each weight in order:
        Open a load if there is none yet or the weight cannot fit
        Place the weight on the current load
    Return how many loads were opened`},walkthrough:`1. With capacity 5, weights 2 and 3 fill the first load.
2. Weight 4 starts a second load.
3. Return 2.`,pythonWalkthrough:`1. With capacity 5, weights 2 and 3 fill the first load.
2. Weight 4 starts a second load.
3. Return 2.`,explanation:"The same count tests shipping days and the maximum permitted sum of each contiguous group.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`weights = [2, 3, 4]
capacity = 5
Output = 2`}],n=[{args:[[2,3,4],5],want:2},{args:[[],5],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
