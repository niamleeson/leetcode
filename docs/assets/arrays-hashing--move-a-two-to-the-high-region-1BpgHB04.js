const n=`An array contains only zero, one and two. The scan position and the inclusive high boundary are valid, scan is at most high, and the scan value is two. Perform one partition move. Return [array, next scan position, new high boundary].

**Examples**

\`\`\`text
nums = [2, 1, 0]
scan = 0
high = 2
Output = [[0, 1, 2], 0, 1]
\`\`\`

\`\`\`text
nums = [1, 2]
scan = 1
high = 1
Output = [[1, 2], 1, 0]
\`\`\``,t=[{title:"Move a two to the high region",intuition:"Move the known high value out of the unknown region. The swapped-in value still needs inspection.",approach:"Swap the two at the scan position with the last unknown value. Return the updated state.",hints:["Was the value swapped in from the high boundary already classified?"],code:`function solve(nums, scan, high) {
    [nums[scan], nums[high]] = [nums[high], nums[scan]];
    return [nums, scan, high - 1];
}`,pythonCode:`def solve(nums, scan, high):
    nums[scan], nums[high] = nums[high], nums[scan]
    return [nums, scan, high - 1]`,englishPseudocode:{javascript:`FUNCTION move a two to the high region
    Swap the two at the scan position with the last unknown value
    Move the high boundary one position left
    Keep the scan position for another inspection
    Return the updated state`,python:`FUNCTION move a two to the high region
    Swap the two at the scan position with the last unknown value
    Move the high boundary one position left
    Keep the scan position for another inspection
    Return the updated state`},walkthrough:`At scan 0 the unknown region in [2, 1, 0] ends at 2.
Swap the 2 with the 0, producing [0, 1, 2].
The unknown region now ends at 1. Return [[0, 1, 2], 0, 1].`,pythonWalkthrough:`At scan 0 the unknown region in [2, 1, 0] ends at 2.
Swap the 2 with the 0, producing [0, 1, 2].
The unknown region now ends at 1. Return [[0, 1, 2], 0, 1].`,explanation:"Only the high region is guaranteed to grow on this move. Inspecting the replacement prevents skipping a zero.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [2, 1, 0]
scan = 0
high = 2
Output = [[0, 1, 2], 0, 1]`}],e=[{args:[[2,1,0],0,2],want:[[0,1,2],0,1]},{args:[[1,2],1,1],want:[[1,2],1,0]}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
