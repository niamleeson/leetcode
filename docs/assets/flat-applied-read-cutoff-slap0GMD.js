const e=`A min-heap already contains the largest k bids seen so far, or all bids if fewer than k have arrived. Return the kth-largest value in a one-element list when available, otherwise []. k is positive.

**Examples**

\`\`\`text
winners = [4, 8, 7]
k = 3
Output = [4]
\`\`\`

\`\`\`text
winners = []
k = 2
Output = []
\`\`\``,n=[{title:"Read the cutoff once enough bids arrive",intuition:"The minimum among exactly k largest values is the kth largest overall.",approach:"Wait until exactly k winner slots are occupied before interpreting the root as the requested rank.",hints:["Check whether the winners fill every required position."],code:`function solve(winners, k) {
    if (winners.length < k) return [];
    return [winners[0]];
}`,pythonCode:`def solve(winners, k):
    return [] if len(winners) < k else [winners[0]]`,englishPseudocode:{javascript:`FUNCTION read the cutoff once enough bids arrive
    Check whether the winners fill every required position.
    Only then read the smallest retained winner as the cutoff.`,python:`FUNCTION read the cutoff once enough bids arrive
    Check whether the winners fill every required position.
    Only then read the smallest retained winner as the cutoff.`},walkthrough:`1. The retained min-heap [4, 8, 7] has three items.
2. For k = 3 the root is the cutoff. Return [4].`,pythonWalkthrough:`1. The retained min-heap [4, 8, 7] has three items.
2. For k = 3 the root is the cutoff. Return [4].`,explanation:"Returning a root from an underfilled heap would claim a rank which has not appeared yet.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`winners = [4, 8, 7]
k = 3
Output = [4]`}],t=[{args:[[4,8,7],3],want:[4]},{args:[[],2],want:[]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
