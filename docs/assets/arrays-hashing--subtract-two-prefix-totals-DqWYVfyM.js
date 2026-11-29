const t=`A prefix table starts with zero, and entry i covers the first i numbers. Return the sum from left through right, both included. Assume the interval is valid.

**Examples**

\`\`\`text
prefix = [0, 2, 7, 6]
left = 1
right = 2
Output = 4
\`\`\`

\`\`\`text
prefix = [0, 3]
left = 0
right = 0
Output = 3
\`\`\``,e=[{title:"Subtract two prefix totals",intuition:"Subtract the sum before the range from the sum through the range.",approach:"Read the total through the last included position. Return the range sum.",hints:["Where does the extra zero shift the right boundary?"],code:`function solve(prefix, left, right) {
    return prefix[right + 1] - prefix[left];
}`,pythonCode:`def solve(prefix, left, right):
    return prefix[right + 1] - prefix[left]`,englishPseudocode:{javascript:`FUNCTION subtract two prefix totals
    Read the total through the last included position
    Remove the total before the first included position
    Return the range sum`,python:`FUNCTION subtract two prefix totals
    Read the total through the last included position
    Remove the total before the first included position
    Return the range sum`},walkthrough:`The prefix table is [0, 2, 7, 6] for [2, 5, −1].
Positions 1 through 2 end at prefix total 6. Before position 1 the total was 2.
Return 6 − 2 = 4.`,pythonWalkthrough:`The prefix table is [0, 2, 7, 6] for [2, 5, −1].
Positions 1 through 2 end at prefix total 6. Before position 1 the total was 2.
Return 6 − 2 = 4.`,explanation:"Every contribution before the range appears once in each total and cancels.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`prefix = [0, 2, 7, 6]
left = 1
right = 2
Output = 4`}],n=[{args:[[0,2,7,6],1,2],want:4},{args:[[0,3],0,0],want:3}],r={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,r as default,t as descriptionMarkdown,e as solutions};
