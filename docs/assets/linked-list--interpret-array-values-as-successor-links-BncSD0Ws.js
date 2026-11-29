const t=`Every value is a valid index. From a given slot return the first three visited indices, counting the starting slot.

**Examples**

\`\`\`text
nums = [1, 3, 1, 2]
start = 0
Output = [0, 1, 3]
\`\`\`

\`\`\`text
nums = [0]
start = 0
Output = [0, 0, 0]
\`\`\``,e=[{title:"Interpret array values as successor links",intuition:"The array itself can describe a graph of successor links.",approach:"Perform two indexed lookups and record the sequence of addresses.",hints:["Treat a stored number as an address for the next read."],code:`function solve(nums, start) {
    let second = nums[start];
    let third = nums[second];
    return [start, second, third];
}`,pythonCode:`def solve(nums, start):
    second = nums[start]
    third = nums[second]
    return [start, second, third]`,englishPseudocode:{javascript:`FUNCTION trace an array as links
    Record the starting slot
    Use its value as the next slot
    Use that slot’s value as the third slot
    Return the three slot numbers`,python:`FUNCTION trace an array as links
    Record the starting slot
    Use its value as the next slot
    Use that slot’s value as the third slot
    Return the three slot numbers`},walkthrough:`1. For [1,3,1,2], start at slot 0.
2. Its value 1 directs you to slot 1.
3. Slot 1 holds 3. Return [0,1,3].`,pythonWalkthrough:`1. For [1,3,1,2], start at slot 0.
2. Its value 1 directs you to slot 1.
3. Slot 1 holds 3. Return [0,1,3].`,explanation:"In the duplicate-number problem, multiple incoming links can lead to the same slot and create the cycle entrance on the walk from zero.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [1, 3, 1, 2]
start = 0
Output = [0, 1, 3]`}],s=[{args:[[1,3,1,2],0],want:[0,1,3]},{args:[[0],0],want:[0,0,0]}],n={descriptionMarkdown:t,solutions:e,cases:s};export{s as cases,n as default,t as descriptionMarkdown,e as solutions};
