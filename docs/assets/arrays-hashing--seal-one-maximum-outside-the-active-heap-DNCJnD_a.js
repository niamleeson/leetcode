const e=`The first size entries of nums form a max-heap, with size at least two. Move its maximum into the final active slot and return [array,new active size]. Stop before repairing the replacement root. Entries beyond size were already sorted.

**Examples**

\`\`\`text
nums = [8, 5, 4, 1]
size = 4
Output = [[1, 5, 4, 8], 3]
\`\`\`

\`\`\`text
nums = [5, 2, 8]
size = 2
Output = [[2, 5, 8], 1]
\`\`\``,t=[{title:"Seal one maximum outside the active heap",intuition:"The root is already the greatest unsorted value. Its final sorted position is the rightmost slot that remains active.",approach:"Swap the root with the last active entry and reduce the active size by one.",hints:["Which index must the next sift never visit?"],code:`function solve(nums, size) {
    let last = size - 1;
    let maximum = nums[0];
    nums[0] = nums[last];
    nums[last] = maximum;
    return [nums, last];
}`,pythonCode:`def solve(nums, size):
    last = size-1
    maximum = nums[0]
    nums[0] = nums[last]
    nums[last] = maximum
    return [nums,last]`,englishPseudocode:{javascript:`FUNCTION finish one heapsort position
    Locate the last active slot
    Exchange that slot with the heap maximum at the root
    Exclude the newly finished position from the heap
    Return the updated array and smaller active size`,python:`FUNCTION finish one heapsort position
    Locate the last active slot
    Exchange that slot with the heap maximum at the root
    Exclude the newly finished position from the heap
    Return the updated array and smaller active size`},walkthrough:`1. The active heap [8,5,4,1] has size 4.
2. Swap 8 and 1 to get [1,5,4,8].
3. Return [[1,5,4,8],3]. Only slots 0 through 2 may take part in the next repair.`,pythonWalkthrough:`1. The active heap [8,5,4,1] has size 4.
2. Swap 8 and 1 to get [1,5,4,8].
3. Return [[1,5,4,8],3]. Only slots 0 through 2 may take part in the next repair.`,explanation:"The previously learned sift can now repair the replacement root as long as it treats the reduced size as the end.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [8, 5, 4, 1]
size = 4
Output = [[1, 5, 4, 8], 3]`}],n=[{args:[[8,5,4,1],4],want:[[1,5,4,8],3]},{args:[[5,2,8],2],want:[[2,5,8],1]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
