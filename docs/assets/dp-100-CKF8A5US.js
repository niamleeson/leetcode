const t=`Using the same two costs per position, find the cheapest cost across [2, 5, 1] with at most one waived toll.

The input lists nonnegative tolls in visit order. You may waive at most one.

**Examples**

\`\`\`text
tolls = [2, 5, 1]
Output = 3
\`\`\`

\`\`\`text
tolls = [8]
Output = 0
\`\`\`

\`\`\`text
tolls = []
Output = 0
\`\`\``,e=[{title:"Carry the pass down a line",intuition:"The cost of using the pass now must come from yesterday’s unused total. Update the used total before charging the new toll to the unused total.",approach:"Carry one total per pass state. Each new toll updates the spent state from either earlier state, then charges the unused state.",hints:["Save the previous unused-pass cost until you have considered waiving the new toll."],code:`function solve(tolls) {
    let unused = 0;
    let used = Infinity;
    for (const toll of tolls) {
        used = Math.min(used + toll, unused);
        unused += toll;
    }
    return Math.min(unused, used);
}`,pythonCode:`def solve(tolls):
    unused = 0
    used = float("inf")
    for toll in tolls:
        used = min(used + toll, unused)
        unused += toll
    return min(unused, used)`,englishPseudocode:{javascript:`FUNCTION find the cheapest line crossing with at most one pass
    Begin with nothing paid and the pass available
    At each toll:
        For a spent pass, choose between paying after an earlier waiver and waiving now
        For an available pass, pay the toll
    Return the cheaper final state`,python:`FUNCTION find the cheapest line crossing with at most one pass
    Begin with nothing paid and the pass available
    At each toll:
        For a spent pass, choose between paying after an earlier waiver and waiving now
        For an available pass, pay the toll
    Return the cheaper final state`},walkthrough:`1. Start at [0, impossible] for [unused,used].
2. At 2 the states are [2,0].
3. At 5 they are [7,2] because waiving 5 costs 2 in total.
4. At 1 they are [8,3]. Return 3.`,pythonWalkthrough:`1. Start at [0, impossible] for [unused,used].
2. At 2 the states are [2,0].
3. At 5 they are [7,2] because waiving 5 costs 2 in total.
4. At 1 they are [8,3]. Return 3.`,explanation:"Before the first toll, a spent pass is impossible. An infinite cost keeps that option out of comparisons until a real waiver creates it.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of tolls."},example:`tolls = [2, 5, 1]
Output = 3`}],n=[{args:[[2,5,1]],want:3},{args:[[8]],want:0},{args:[[]],want:0}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
