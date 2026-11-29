const t=`Given an array, a valid start, and a positive width that fits, return the consecutive entries covered by that window.

**Examples**

\`\`\`text
nums = [8, 4, 6, 2]
start = 1
width = 2
Output = [4, 6]
\`\`\`

\`\`\`text
nums = [3]
start = 0
width = 1
Output = [3]
\`\`\``,n=[{title:"Mark the entries in one window",intuition:"A window chooses consecutive positions. Its endpoint for slicing is the first position just outside the window.",approach:"Start copying at the given position. Return that consecutive group.",hints:["How far from the start is the first excluded position?"],code:`function solve(nums, start, width) {
    return nums.slice(start, start + width);
}`,pythonCode:`def solve(nums, start, width):
    return nums[start:start + width]`,englishPseudocode:{javascript:`FUNCTION mark the entries in one window
    Start copying at the given position
    Stop after copying the requested number of entries
    Return that consecutive group`,python:`FUNCTION mark the entries in one window
    Start copying at the given position
    Stop after copying the requested number of entries
    Return that consecutive group`},walkthrough:`In [8, 4, 6, 2], start at position 1.
A width of 2 covers positions 1 and 2. Stop before position 3.
Return [4, 6].`,pythonWalkthrough:`In [8, 4, 6, 2], start at position 1.
A width of 2 covers positions 1 and 2. Stop before position 3.
Return [4, 6].`,explanation:"The first excluded position is also the first new entry when this window expands on the right.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"Window width. Space includes the returned window."},example:`nums = [8, 4, 6, 2]
start = 1
width = 2
Output = [4, 6]`}],e=[{args:[[8,4,6,2],1,2],want:[4,6]},{args:[[3],0,1],want:[3]}],i={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,i as default,t as descriptionMarkdown,n as solutions};
