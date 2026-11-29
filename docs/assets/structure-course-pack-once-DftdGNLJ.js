const e=`Each supply is [weight, value] with positive integer weight and nonnegative integer value. Each supply can be taken at most once. Return the greatest total value that fits the nonnegative integer capacity.

**Examples**

\`\`\`text
supplies = [[2, 3], [3, 4]]
capacity = 4
Output = 4
\`\`\`

\`\`\`text
supplies = []
capacity = 0
Output = 0
\`\`\``,t=[{title:"Pack a tiny bag with single-use supplies",intuition:"Loop direction controls whether a smaller capacity may already contain the current supply.",hints:["Should the leftover-space entry come from the old supply set or the newly updated one?"],approach:"For every supply update only the capacities in which its weight fits.",explanation:"Descending capacity reads the smaller entry before it has been updated with this supply.",code:`function solve(supplies, capacity) {
    const best = Array(capacity + 1).fill(0);
    for (const [weight, value] of supplies) {
        for (let c = capacity; c >= weight; c--) {
            best[c] = Math.max(best[c], value + best[c - weight]);
        }
    }
    return best[capacity];
}`,pythonCode:`def solve(supplies, capacity):
    best = [0] * (capacity + 1)
    for weight, value in supplies:
        for c in range(capacity, weight - 1, -1):
            best[c] = max(best[c], value + best[c - weight])
    return best[capacity]`,englishPseudocode:{javascript:`FUNCTION pack a tiny bag with single-use supplies
    Start every capacity with value zero
    For each available supply:
        Visit smaller capacities after larger ones so an item is still unused when read
        Where the supply fits, compare skipping it with taking it and filling the leftover space
    Return the best value at the full capacity`,python:`FUNCTION pack a tiny bag with single-use supplies
    Start every capacity with value zero
    For each available supply:
        Visit smaller capacities after larger ones so an item is still unused when read
        Where the supply fits, compare skipping it with taking it and filling the leftover space
    Return the best value at the full capacity`},walkthrough:"With [(2,3),(3,4)] and capacity 4, the first supply sets capacities 4, 3 and 2 to 3. The next supply improves capacity 4 to 4 using leftover capacity 1, then improves capacity 3 to 4. Return 4.",pythonWalkthrough:"With [(2,3),(3,4)] and capacity 4, the first supply sets capacities 4, 3 and 2 to 3. The next supply improves capacity 4 to 4 using leftover capacity 1, then improves capacity 3 to 4. Return 4.",timeComplexity:"O((N + 1) * (C + 1))",spaceComplexity:"O(C + 1)",variables:{N:"number of supply types",C:"bag capacity"},example:`supplies = [[2, 3], [3, 4]]
capacity = 4
Output = 4`}],a=[{args:[[[2,3],[3,4]],4],want:4},{args:[[],0],want:0}],i={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,i as default,e as descriptionMarkdown,t as solutions};
