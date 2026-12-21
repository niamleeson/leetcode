const e="Write solve(nums, mid). Count the subarrays where index mid is the rightmost occurrence of the largest value. Use zero-based indices. The array is nonempty and mid is a valid index.\n\n**Examples**\n\n```text\nsolve([2,3,3,1], 2)\nOutput = 6\n```\n\n```text\nsolve([2,3,3,1], 1)\nOutput = 2\n```",t={question:"Why can an equal number appear to the left of mid but not to its right?",answer:"The later copy wins a tie. An earlier equal number leaves mid in charge. A later equal number would take its place."},n=[{title:"Count the subarrays one maximum represents",code:`function solve(nums, mid) {
    let left = mid - 1;
    while (left >= 0 && nums[left] <= nums[mid]) left--;
    let right = mid + 1;
    while (right < nums.length && nums[right] < nums[mid]) right++;
    return (mid - left) * (right - mid);
}`,pythonCode:`def solve(nums, mid):
    left = mid - 1
    while left >= 0 and nums[left] <= nums[mid]:
        left -= 1
    right = mid + 1
    while right < len(nums) and nums[right] < nums[mid]:
        right += 1
    return (mid - left) * (right - mid)`,englishPseudocode:{javascript:`FUNCTION count subarrays for one maximum
    Scan left past smaller or equal numbers
    Scan right past strictly smaller numbers
    Count valid starts after the left boundary through mid
    Count valid ends from mid to before the right boundary
    Return the product of these counts`,python:`FUNCTION count subarrays for one maximum
    Scan left past smaller or equal numbers
    Scan right past strictly smaller numbers
    Count valid starts after the left boundary through mid
    Count valid ends from mid to before the right boundary
    Return the product of these counts`},walkthrough:"Use [2, 3, 3, 1] and mid = 2. Move left past 3 and 2 to −1. Move right past 1 to 4. Starts are 0, 1, 2 and ends are 2, 3. Return 3 × 2 = 6.",pythonWalkthrough:"For [2, 3, 3, 1] at mid = 2, left goes from 1 to 0 to −1. right goes from 3 to 4. Return (2 − (−1)) × (4 − 2) = 6.",intuition:"Imagine holding mid still and choosing two endpoints. Every legal start can be paired with every legal end.",approach:"Find the first larger value on the left and the first larger or equal value on the right. Stop before either boundary.",hints:["Can the earlier 3 win if you include both copies?","List the possible starting and ending indices separately."],explanation:"The start can be any index from left + 1 through mid. There are mid − left choices. The end can be any index from mid through right − 1. There are right − mid choices. Multiplying counts every valid pair once.",timeComplexity:"O(n)",spaceComplexity:"O(1) extra space",variables:{n:"length of nums"}}],r=[{args:[[2,3,3,1],2],want:6},{args:[[2,3,3,1],1],want:2},{args:[[9],0],want:1},{args:[[5,1,5],2],want:3},{args:[[4,2,3],1],want:1},{args:[[7,2,6,3,8],2],want:4}],a={descriptionMarkdown:e,designCheck:t,solutions:n,cases:r};export{r as cases,a as default,e as descriptionMarkdown,t as designCheck,n as solutions};
