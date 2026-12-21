const t="Write solve(nums). Add the largest value of every nonempty contiguous subarray. Count equal maxima only once per subarray. The input is a nonempty integer array. Aim for linear time.\n\n**Examples**\n\n```text\nsolve([2,1,3])\nOutput = 14\n```\n\n```text\nsolve([3,3])\nOutput = 9\n```",e={question:"When we pop an index, where do its two boundaries come from?",answer:"The incoming index is the right boundary. The new stack top is the closest larger value on the left, or −1 if the stack is empty."},n=[{title:"Sum all subarray maxima in one scan",code:`function solve(nums) {
    const stack = [];
    let total = 0;
    for (let right = 0; right <= nums.length; right++) {
        while (stack.length) {
            const mid = stack[stack.length - 1];
            if (right < nums.length && nums[mid] > nums[right]) break;
            stack.pop();
            const left = stack.length ? stack[stack.length - 1] : -1;
            total += nums[mid] * (mid - left) * (right - mid);
        }
        if (right < nums.length) stack.push(right);
    }
    return total;
}`,pythonCode:`def solve(nums):
    stack = []
    total = 0
    for right in range(len(nums) + 1):
        while stack:
            mid = stack[-1]
            if right < len(nums) and nums[mid] > nums[right]:
                break
            stack.pop()
            left = stack[-1] if stack else -1
            total += nums[mid] * (mid - left) * (right - mid)
        if right < len(nums):
            stack.append(right)
    return total`,englishPseudocode:{javascript:`FUNCTION add the maximum of every subarray
    Start a total of zero and an empty stack
    Scan through one position past the last element
        While the current value beats or ties the top, or the array has ended
            Pop the middle index and read its left boundary
            Add its value times the valid starts times the valid ends
        Push the current index if it is inside the array
    Return the total`,python:`FUNCTION add the maximum of every subarray
    Start a total of zero and an empty stack
    Scan through one position past the last element
        While the current value beats or ties the top, or the array has ended
            Pop the middle index and read its left boundary
            Add its value times the valid starts times the valid ends
        Push the current index if it is inside the array
    Return the total`},walkthrough:"On [2, 1, 3], push 0 and 1. At index 2, pop 1 and add 1 × 1 × 1 = 1. Pop 0 and add 2 × 1 × 2 = 4. Push 2. At the end pop 2 and add 3 × 3 × 1 = 9. Return 14.",pythonWalkthrough:"On [2, 1, 3], stack starts with [0, 1]. When right = 2, pop 1 with left = 0, then 0 with left = −1. The total becomes 1 + 4. Append 2. At right = 3, add 9 for the final index. Return 14.",intuition:"One pop gives all the information needed to count one maximum. Multiply the number of subarrays by that maximum.",approach:"Pop whenever the arriving value wins, including ties. Count each popped value immediately. Use an extra iteration to empty the stack.",hints:["Which boundary appears just after a pop?","How do you count an index that never sees a larger value?"],explanation:"Every start and end in the two allowed intervals gives a subarray with this index as its rightmost maximum. The extra iteration supplies the array length as the boundary for every remaining index, so nothing is left uncounted.",timeComplexity:"O(n)",spaceComplexity:"O(n)",variables:{n:"length of nums"}}],a=[{args:[[2,1,3]],want:14},{args:[[3,3]],want:9},{args:[[1,3,3]],want:16},{args:[[-2,-1]],want:-4},{args:[[7]],want:7},{args:[[3,2,1]],want:14}],i={descriptionMarkdown:t,designCheck:e,solutions:n,cases:a};export{a as cases,i as default,t as descriptionMarkdown,e as designCheck,n as solutions};
