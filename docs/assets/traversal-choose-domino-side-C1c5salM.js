const t=`Every domino contains target. Return the smaller cost of making all tops equal to target or making all bottoms equal to it.

**Examples**

\`\`\`text
tops = [2, 4, 3]
bottoms = [2, 2, 2]
target = 2
Output = 0
\`\`\`

\`\`\`text
tops = [3, 2]
bottoms = [2, 1]
target = 2
Output = 1
\`\`\``,o=[{title:"Choose which row to make equal",intuition:"Choose one row for the whole board. Mixing the cheaper side of each individual domino would describe a different goal.",approach:"Count mismatches in the top row and bottom row separately. Return the smaller total under the guarantee that every tile contains the target.",hints:["Can one double-target domino increase either cost?"],code:`function solve(tops, bottoms, target) {
    let topFlips = 0;
    let bottomFlips = 0;
    for (let i = 0; i < tops.length; i++) {
        if (tops[i] !== target) topFlips++;
        if (bottoms[i] !== target) bottomFlips++;
    }
    return Math.min(topFlips, bottomFlips);
}`,pythonCode:`def solve(tops, bottoms, target):
    top_flips = bottom_flips = 0
    for top, bottom in zip(tops, bottoms):
        if top != target:
            top_flips += 1
        if bottom != target:
            bottom_flips += 1
    return min(top_flips, bottom_flips)`,englishPseudocode:{javascript:`FUNCTION choose which row to make equal
    Keep separate costs for choosing the top row and the bottom row
    Visit each aligned pair
        Count a top-row flip if its top misses
        Count a bottom-row flip if its bottom misses
    Return the cheaper complete-row plan`,python:`FUNCTION choose which row to make equal
    Keep separate costs for choosing the top row and the bottom row
    Visit each aligned pair
        Count a top-row flip if its top misses
        Count a bottom-row flip if its bottom misses
    Return the cheaper complete-row plan`},explanation:"A tile showing the target on both sides costs zero in either plan. The smaller total corresponds to a single consistent choice of row.",walkthrough:"With tops=[2,4,3], bottoms=[2,2,2], target=2, both totals start at 0. The first tile adds nothing. The next two each add one top flip. Compare 2 with 0 and return 0.",pythonWalkthrough:"With tops=[2,4,3], bottoms=[2,2,2], target=2, both totals start at 0. The first tile adds nothing. The next two each add one top flip. Compare 2 with 0 and return 0.",example:`tops = [2, 4, 3]
bottoms = [2, 2, 2]
target = 2
Output = 0`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of dominoes"}}],e=[{args:[[2,4,3],[2,2,2],2],want:0},{args:[[3,2],[2,1],2],want:1}],n={descriptionMarkdown:t,solutions:o,cases:e};export{e as cases,n as default,t as descriptionMarkdown,o as solutions};
