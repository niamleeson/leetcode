const n="You already know the number of finished boards under each legal first queen placement. Return the total number of finished boards.\n\n**Examples**\n\n```text\nbranchCounts = [0, 1, 1, 0]\nOutput = 2\n```\n\n```text\nbranchCounts = []\nOutput = 0\n```",e=[{title:"Count completed branches",intuition:"Boards choosing different first columns belong to different branches, so their counts can be added.",approach:"Accumulate the counts from every legal branch, including branches that finish no boards.",hints:["Does collecting a count require copying each board?"],code:`function solve(branchCounts) {
    return branchCounts.reduce((total, count) => total + count, 0);
}`,pythonCode:`def solve(branchCounts):
    return sum(branchCounts)`,englishPseudocode:{javascript:`FUNCTION count completed branches
    Begin with zero completed boards
    For every first placement, add the number of completions below it
    Return the total`,python:`FUNCTION count completed branches
    Begin with zero completed boards
    For every first placement, add the number of completions below it
    Return the total`},walkthrough:`Four first columns have completion counts [0,1,1,0].
The running totals are 0,1,2,2.
Return 2.`,pythonWalkthrough:`Four first columns have completion counts [0,1,1,0].
The running totals are 0,1,2,2.
Return 2.`,explanation:"In the full search a valid finished board contributes one and a dead end contributes zero.",timeComplexity:"O(B)",spaceComplexity:"O(1)",variables:{B:"number of supplied branch counts"},example:`branchCounts = [0, 1, 1, 0]
Output = 2`}],t=[{args:[[0,1,1,0]],want:2},{args:[[]],want:0}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
