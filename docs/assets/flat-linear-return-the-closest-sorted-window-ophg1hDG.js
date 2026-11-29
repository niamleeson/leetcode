const t=`Return the k values closest to target in a nondecreasing integer row, in sorted order. Prefer smaller values on equal distance. The width is between one and the row length. Binary-search the start.

**Examples**

\`\`\`text
nums = [1, 3, 5, 7, 9]
k = 2
target = 6
Output = [5, 7]
\`\`\`

\`\`\`text
nums = [1, 3]
k = 1
target = 2
Output = [1]
\`\`\``,e=[{args:[[1,3,5,7,9],2,6],want:[5,7]},{args:[[1,3],1,2],want:[1]}],s=[{title:"Return the closest sorted window",intuition:"Neighboring windows differ only at the two outside values. When the left outside value is too far away, all earlier starts can be discarded.",approach:"Search from the earliest through the latest valid start. While more than one start is possible. Return the requested width starting at the surviving position.",hints:["How many possible start positions are there if the whole row is requested?"],code:`function solve(nums, k, target) {
    let lo = 0;
    let hi = (nums.length - k);
    while ((lo < hi)) {
        let mid = Math.floor((lo + hi) / 2);
        if (((target - nums[mid]) > (nums[(mid + k)] - target))) {
            lo = (mid + 1);
        } else {
            hi = mid;
        }
    }
    return nums.slice(lo, (lo + k));
}`,pythonCode:`def solve(nums, k, target):
    lo = 0
    hi = len(nums) - k
    while lo < hi:
        mid = (lo + hi) // 2
        if target - nums[mid] > nums[mid + k] - target:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo:lo + k]`,englishPseudocode:{javascript:`FUNCTION return the closest sorted window
    Search from the earliest through the latest valid start
    While more than one start is possible:
        At the middle start compare the loss at its left edge with the gain just beyond its right edge
        If shifting right improves the choice, discard this start and every earlier start
        Otherwise keep this start and discard later ones
    Return the requested width starting at the surviving position`,python:`FUNCTION return the closest sorted window
    Search from the earliest through the latest valid start
    While more than one start is possible:
        At the middle start compare the loss at its left edge with the gain just beyond its right edge
        If shifting right improves the choice, discard this start and every earlier start
        Otherwise keep this start and discard later ones
    Return the requested width starting at the surviving position`},walkthrough:`1. In [1,3,5,7,9] select two closest to 6. Starts run from 0 to 3.
2. At start 1 compare left distance 3 with right distance 1. Move right to starts 2–3.
3. At start 2 compare 1 with 3. Keep 2 and return [5,7].`,pythonWalkthrough:`1. In [1,3,5,7,9] select two closest to 6. Starts run from 0 to 3.
2. At start 1 compare left distance 3 with right distance 1. Move right to starts 2–3.
3. At start 2 compare 1 with 3. Keep 2 and return [5,7].`,explanation:"The left signed difference decreases as the start moves right and the right one increases. Equality keeps the smaller value. Signed comparisons also handle targets outside the row.",timeComplexity:"O(log(N - K + 1) + K)",spaceComplexity:"O(K)",variables:{N:"number of sorted entries",K:"width, including the output"},example:`nums = [1, 3, 5, 7, 9]
k = 2
target = 6
Output = [5, 7]`}],n={descriptionMarkdown:t,cases:e,solutions:s};export{e as cases,n as default,t as descriptionMarkdown,s as solutions};
