const e=`An array of length n has been reversed in preparation for a right rotation. The effective rotation k is between zero and n−1. Return the next two inclusive reversal ranges in order. An end smaller than its start denotes an empty range.

**Examples**

\`\`\`text
n = 5
k = 2
Output = [[0, 1], [2, 4]]
\`\`\`

\`\`\`text
n = 3
k = 0
Output = [[0, -1], [0, 2]]
\`\`\``,t=[{title:"Mark the blocks after a full reversal",intuition:"Whole-array reversal moves the suffix in front but reverses both blocks internally.",approach:"Cut the reversed array after k entries and report both sides of the cut.",hints:["A block of length k starting at zero ends one slot before k."],code:`function solve(n, k) {
    return [[0, k - 1], [k, n - 1]];
}`,pythonCode:`def solve(n, k):
    return [[0,k-1],[k,n-1]]`,englishPseudocode:{javascript:`FUNCTION locate blocks after the whole array flips
    Reserve the first k positions for the formerly trailing block
    Place the other block immediately afterward through the final slot
    Return both inclusive ranges`,python:`FUNCTION locate blocks after the whole array flips
    Reserve the first k positions for the formerly trailing block
    Place the other block immediately afterward through the final slot
    Return both inclusive ranges`},walkthrough:`1. Rotating [A,B,C,D,E] right by 2 begins by reversing it to [E,D,C,B,A].
2. The first two slots contain the old suffix in reverse order. The others hold the old prefix backward.
3. Return [[0,1],[2,4]]. Reversing each block restores its internal order.`,pythonWalkthrough:`1. Rotating [A,B,C,D,E] right by 2 begins by reversing it to [E,D,C,B,A].
2. The first two slots contain the old suffix in reverse order. The others hold the old prefix backward.
3. Return [[0,1],[2,4]]. Reversing each block restores its internal order.`,explanation:"With a zero rotation, the first interval is empty and reversing the entire second one undoes the first reversal.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 5
k = 2
Output = [[0, 1], [2, 4]]`}],r=[{args:[5,2],want:[[0,1],[2,4]]},{args:[3,0],want:[[0,-1],[0,2]]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
