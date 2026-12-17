const e="Write `solve(nums)` for at least three integers. Choose two positions and assign integers to them. The low score is the smallest absolute difference over distinct positions. The high score is the largest such difference. Return the smallest achievable sum of the low and high scores.\n\n**Examples**\n\n```text\nnums = [20,4,6,5,0]\nOutput = 2\n```\n\n```text\nnums = [9,2,7]\nOutput = 0\n```",t={question:"How could two edited positions make the low score vanish while also reducing the high score? Which values must survive?",answer:"Copy a retained value into both edited positions. This gives a repeated value and keeps both replacements inside the retained range. Minimize that range among blocks of n − 2 sorted values."},n=[{title:"Minimize the score with two edits",intuition:"Repeated values make the smallest distance zero. The largest distance is the gap between the extremes.",approach:"Scan the input, retaining the three smallest values in ascending order and the three largest in descending order. Price changing two low extremes, one at each end, or two high extremes. Return the cheapest.",hints:["Keep duplicates as separate positions when collecting the extremes.","Which six values would you need from the sorted array to price all three choices?"],explanation:"Every choice leaves n − 2 original entries, so the final high score is at least the narrowest range containing that many entries. Putting both changed entries equal to a retained entry realizes that range with low score zero. Tracking just three values at each end takes bounded work per input.",code:`function solve(nums) {
    const low = [], high = [];
    for (const x of nums) {
        low.push(x);
        low.sort((a, b) => a - b);
        if (low.length > 3) low.pop();
        high.push(x);
        high.sort((a, b) => b - a);
        if (high.length > 3) high.pop();
    }
    return Math.min(high[0] - low[2], high[1] - low[1], high[2] - low[0]);
}`,pythonCode:`def solve(nums):
    low, high = [], []
    for x in nums:
        low = sorted(low + [x])[:3]
        high = sorted(high + [x], reverse=True)[:3]
    return min(high[0] - low[2], high[1] - low[1], high[2] - low[0])`,englishPseudocode:{javascript:`FUNCTION minimize the score with two edits
    Keep the lowest three entries and the highest three entries as values arrive
    Compute the ranges after excluding two low, one of each, or two high entries
    Return the smallest range`,python:`FUNCTION minimize the score with two edits
    Keep the lowest three entries and the highest three entries as values arrive
    Compute the ranges after excluding two low, one of each, or two high entries
    Return the smallest range`},walkthrough:`1. For [20, 4, 6, 5, 0], the low entries in ascending order are [0, 4, 5] and the high entries in descending order are [20, 6, 5].
2. The candidate ranges are 15, 2 and 5. Change 0 and 20 to 5. The remaining extremes 4 and 6 are two apart, and repeated 5s give low score zero.`,pythonWalkthrough:`1. For [20, 4, 6, 5, 0], the low entries in ascending order are [0, 4, 5] and the high entries in descending order are [20, 6, 5].
2. The candidate ranges are 15, 2 and 5. Change 0 and 20 to 5. The remaining extremes 4 and 6 are two apart, and repeated 5s give low score zero.`,timeComplexity:"O(n)",spaceComplexity:"O(1)",variables:{n:"number of input values"},example:`nums = [20,4,6,5,0]
Output = 2`}],s=[{args:[[20,4,6,5,0]],want:2},{args:[[9,2,7]],want:0},{args:[[1,1,1,99,100]],want:0},{args:[[1,2,3,4,50,60]],want:3},{args:[[1,2,60,61,62,63]],want:3}],i={descriptionMarkdown:e,designCheck:t,solutions:n,cases:s};export{s as cases,i as default,e as descriptionMarkdown,t as designCheck,n as solutions};
