const e="Write solve(nums). For each nonempty prefix, return its largest value minus its smallest. The result is a list, one number per prefix. The input contains at least one integer.\n\n**Examples**\n\n```text\nsolve([3,1,2,5])\nOutput = [0,2,2,4]\n```\n\n```text\nsolve([-3,-3,-5])\nOutput = [0,0,2]\n```",n={question:"When the next number lies between the current minimum and maximum, what changes?",answer:"The prefix grows by one, but its range stays the same. Keep both extremes and append the same difference."},t=[{title:"Grow a subarray one value at a time",code:`function solve(nums) {
    let low = nums[0], high = nums[0];
    const ranges = [];
    for (const x of nums) {
        low = Math.min(low, x);
        high = Math.max(high, x);
        ranges.push(high - low);
    }
    return ranges;
}`,pythonCode:`def solve(nums):
    low = high = nums[0]
    ranges = []
    for x in nums:
        low = min(low, x)
        high = max(high, x)
        ranges.append(high - low)
    return ranges`,englishPseudocode:{javascript:`FUNCTION find each prefix range
    Set both extremes to the first number
    For each number from left to right
        Update the smallest and largest values
        Record the largest minus the smallest
    Return the recorded differences`,python:`FUNCTION find each prefix range
    Set both extremes to the first number
    For each number from left to right
        Update the smallest and largest values
        Record the largest minus the smallest
    Return the recorded differences`},walkthrough:"For [3, 1, 2, 5], start with low = high = 3 and push 0. The 1 lowers low, so push 2. The 2 is inside [1, 3], so push 2 again. Finally 5 raises high. Push 4 and return [0, 2, 2, 4].",pythonWalkthrough:"On [3, 1, 2, 5], the pairs (low, high) are (3, 3), (1, 3), (1, 3) and (1, 5). Append their differences in order, giving [0, 2, 2, 4].",intuition:"Fix the left end. A new number can change the range only by setting a new low or high.",approach:"Scan once and append high − low after each update.",hints:["What is the range of a single number?","Which two values from the last prefix must you remember?"],explanation:"The previous extremes summarize every value already included. Comparing them with the next number gives both extremes of the longer prefix. This is the range calculation the daily question needs for every start.",timeComplexity:"O(n)",spaceComplexity:"O(1) extra space plus O(n) output",variables:{n:"number of input values"}}],s=[{args:[[3,1,2,5]],want:[0,2,2,4]},{args:[[-3,-3,-5]],want:[0,0,2]},{args:[[7]],want:[0]},{args:[[1,3,3]],want:[0,2,2]},{args:[[4,3,2,1]],want:[0,1,2,3]}],a={descriptionMarkdown:e,designCheck:n,solutions:t,cases:s};export{s as cases,a as default,e as descriptionMarkdown,n as designCheck,t as solutions};
