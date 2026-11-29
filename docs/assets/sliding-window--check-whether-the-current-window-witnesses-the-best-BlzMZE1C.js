const e=`Given counts of A and B after a slide, a replacement budget, and an already achieved best length, return [is this particular window valid, updated best achievable length]. This exercise tracks actual validity; earlier valid lengths remain achievable.

**Examples**

\`\`\`text
a = 2
b = 2
budget = 1
best = 4
Output = [false, 4]
\`\`\`

\`\`\`text
a = 4
b = 1
budget = 1
best = 4
Output = [true, 5]
\`\`\`

\`\`\`text
a = 1
b = 1
budget = 0
best = 2
Output = [false, 2]
\`\`\``,t=[{title:"Check whether the current window witnesses the best",intuition:"The best result belongs to any earlier valid window, not necessarily the one currently under inspection.",approach:"Test the current window with its actual most frequent letter and compare with the previously achieved best.",hints:["Count ABAB’s true replacements, then ask whether the old length-4 witness disappeared."],code:`function solve(a, b, budget, best) {
    let width = a + b;
    let cost = width - Math.max(a, b);
    if (cost <= budget) {
        return [true, Math.max(best, width)];
    }
    return [false, best];
}`,pythonCode:`def solve(a, b, budget, best):
    width = a+b
    cost = width-max(a,b)
    if cost <= budget:
        return [True,max(best,width)]
    return [False,best]`,englishPseudocode:{javascript:`FUNCTION separate a witness from the saved best
    Compute the true replacement cost using the current counts
    If the current window fits the budget, it may improve the best length
    If it does not fit, retain the previous best
    Return actual validity and the best length`,python:`FUNCTION separate a witness from the saved best
    Compute the true replacement cost using the current counts
    If the current window fits the budget, it may improve the best length
    If it does not fit, retain the previous best
    Return actual validity and the best length`},walkthrough:`1. AABA previously achieved length 4 with budget 1 and frequency record 3.
2. Append B and drop the first A, giving ABAB with two As and two Bs. It needs two replacements.
3. Return [false,4]. ABAB is not a new witness; AABA still justifies 4.`,pythonWalkthrough:`1. AABA previously achieved length 4 with budget 1 and frequency record 3.
2. Append B and drop the first A, giving ABAB with two As and two Bs. It needs two replacements.
3. Return [false,4]. ABAB is not a new witness; AABA still justifies 4.`,explanation:"A stale frequency record can let the optimized scan preserve a size that was already possible. To grow beyond that size, the length must stay within the budget of a sufficiently high record; when a new record is reached, the corresponding window contains the repetitions needed for that growth.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 2
budget = 1
best = 4
Output = [false, 4]`}],n=[{args:[2,2,1,4],want:[!1,4]},{args:[4,1,1,4],want:[!0,5]},{args:[1,1,0,2],want:[!1,2]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
