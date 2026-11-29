const e=`Each supply is [weight, value] with positive integer weight and nonnegative integer value. Any supply can be taken repeatedly. Return the greatest total value that fits the nonnegative integer capacity.

**Examples**

\`\`\`text
supplies = [[2, 3], [3, 4]]
capacity = 4
Output = 6
\`\`\`

\`\`\`text
supplies = []
capacity = 0
Output = 0
\`\`\``,t=[{title:"Pack a tiny bag with repeatable supplies",intuition:"Loop direction controls whether a smaller capacity may already contain the current supply.",hints:["Should the leftover-space entry come from the old supply set or the newly updated one?"],approach:"For every supply update only the capacities in which its weight fits.",explanation:"Increasing capacity lets a newly improved entry contribute another copy.",code:`function solve(supplies, capacity) {
    const best = Array(capacity + 1).fill(0);
    for (const [weight, value] of supplies) {
        for (let c = weight; c <= capacity; c++) {
            best[c] = Math.max(best[c], value + best[c - weight]);
        }
    }
    return best[capacity];
}`,pythonCode:`def solve(supplies, capacity):
    best = [0] * (capacity + 1)
    for weight, value in supplies:
        for c in range(weight, capacity + 1):
            best[c] = max(best[c], value + best[c - weight])
    return best[capacity]`,englishPseudocode:{javascript:`FUNCTION pack a tiny bag with repeatable supplies
    Start every capacity with value zero
    For each available supply:
        Visit larger capacities after smaller ones so a supply may be reused
        Where the supply fits, compare skipping it with taking it and filling the leftover space
    Return the best value at the full capacity`,python:`FUNCTION pack a tiny bag with repeatable supplies
    Start every capacity with value zero
    For each available supply:
        Visit larger capacities after smaller ones so a supply may be reused
        Where the supply fits, compare skipping it with taking it and filling the leftover space
    Return the best value at the full capacity`},walkthrough:"With [(2,3),(3,4)] and capacity 4, weight 2 gives values 3, 3, 6 at capacities 2, 3, 4. Weight 3 improves capacity 3 to 4, but its offer of 4 at capacity 4 loses to 6. Return 6.",pythonWalkthrough:"With [(2,3),(3,4)] and capacity 4, weight 2 gives values 3, 3, 6 at capacities 2, 3, 4. Weight 3 improves capacity 3 to 4, but its offer of 4 at capacity 4 loses to 6. Return 6.",timeComplexity:"O((N + 1) * (C + 1))",spaceComplexity:"O(C + 1)",variables:{N:"number of supply types",C:"bag capacity"},example:`supplies = [[2, 3], [3, 4]]
capacity = 4
Output = 6`}],a=[{args:[[[2,3],[3,4]],4],want:6},{args:[[],0],want:0}],i={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,i as default,e as descriptionMarkdown,t as solutions};
