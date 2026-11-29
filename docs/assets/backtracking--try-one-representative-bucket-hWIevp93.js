const e=`Given current bucket totals, a common limit, and a new value, return the first eligible bucket index for each distinct current total.

**Examples**

\`\`\`text
totals = [0, 0, 2, 3]
limit = 4
value = 2
Output = [0, 2]
\`\`\`

\`\`\`text
totals = [1, 1]
limit = 2
value = 1
Output = [0]
\`\`\``,t=[{title:"Try one representative bucket",intuition:"Buckets with equal totals have interchangeable remaining capacity. Only one placement at each such total needs exploring.",approach:"Remember the eligible bucket totals already offered in this branch.",hints:["Would swapping labels on two equally full buckets change feasibility?"],code:`function solve(totals, limit, value) {
    const seen = new Set(), choices = [];
    for (let i = 0; i < totals.length; i++) {
        const total = totals[i];
        if (total + value <= limit && !seen.has(total)) {
            choices.push(i);
            seen.add(total);
        }
    }
    return choices;
}`,pythonCode:`def solve(totals, limit, value):
    seen = set()
    choices = []
    for i, total in enumerate(totals):
        if total + value <= limit and total not in seen:
            choices.append(i)
            seen.add(total)
    return choices`,englishPseudocode:{javascript:`FUNCTION try one representative bucket
    For each bucket whose current total leaves enough space:
        Offer it only if this level has not yet tried its current total
        Remember any total offered
    Return the representative indices`,python:`FUNCTION try one representative bucket
    For each bucket whose current total leaves enough space:
        Offer it only if this level has not yet tried its current total
        Remember any total offered
    Return the representative indices`},walkthrough:`Totals [0,0,2,3], limit 4, value 2.
Offer bucket 0, skip equal bucket 1, offer bucket 2, and reject bucket 3 for overflow.
Return [0,2].`,pythonWalkthrough:`Totals [0,0,2,3], limit 4, value 2.
Offer bucket 0, skip equal bucket 1, offer bucket 2, and reject bucket 3 for overflow.
Return [0,2].`,explanation:"This symmetry rule applies when all buckets have the same target and the same placement rules.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"number of buckets"},example:`totals = [0, 0, 2, 3]
limit = 4
value = 2
Output = [0, 2]`}],n=[{args:[[0,0,2,3],4,2],want:[0,2]},{args:[[1,1],2,1],want:[0]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
