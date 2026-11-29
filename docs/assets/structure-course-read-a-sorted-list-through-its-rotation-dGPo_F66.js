const t=`Read the value at a zero-based sorted rank in a cyclically shifted list. You are given the index pivot of a smallest value that begins the sorted order and a valid rank.

**Examples**

\`\`\`text
nums = [6, 8, 1, 4]
pivot = 2
rank = 2
Output = 6
\`\`\`

\`\`\`text
nums = [2]
pivot = 0
rank = 0
Output = 2
\`\`\``,e=[{title:"Read a sorted list through its rotation",intuition:"Mapping a virtual sorted position to storage lets binary search use ordinary comparisons.",approach:"Start at the smallest key’s physical index and wrap as needed to read the requested rank.",hints:["Begin at the pivot representing the smallest value."],code:`function solve(nums, pivot, rank) {
    return nums[(pivot + rank) % nums.length];
}`,pythonCode:`def solve(nums, pivot, rank):
    return nums[(pivot + rank) % len(nums)]`,englishPseudocode:{javascript:`FUNCTION read a sorted list through its rotation
    Begin at the pivot representing the smallest value.
    Advance through the requested rank, wrapping when needed.
    Read the value at the resulting slot.`,python:`FUNCTION read a sorted list through its rotation
    Begin at the pivot representing the smallest value.
    Advance through the requested rank, wrapping when needed.
    Read the value at the resulting slot.`},walkthrough:`1. For [6, 8, 1, 4], pivot 2 holds 1.
2. Rank 2 moves past 4 and wraps to 6. Return 6.`,pythonWalkthrough:`1. For [6, 8, 1, 4], pivot 2 holds 1.
2. Rank 2 moves past 4 and wraps to 6. Return 6.`,explanation:"Rank zero always returns the value at the supplied pivot.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [6, 8, 1, 4]
pivot = 2
rank = 2
Output = 6`}],n=[{args:[[6,8,1,4],2,2],want:6},{args:[[2],0,0],want:2}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
