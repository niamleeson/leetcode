const e=`Return whether two different entries in the sorted price list sum to target.

**Examples**

\`\`\`text
prices = [1, 3, 4, 8]
target = 7
Output = true
\`\`\`

\`\`\`text
prices = [4]
target = 8
Output = false
\`\`\``,t=[{title:"Does a sorted row contain the exact fare?",intuition:"The smallest and largest remaining prices bound the sums possible with either one.",approach:"Place pointers at opposite ends. While they refer to different entries. Report failure when no pair remains.",hints:["If even the largest partner is too small, which entry can you eliminate?"],code:`function solve(prices, target) {
    let left = 0;
    let right = prices.length - 1;
    while (left < right) {
        const sum = prices[left] + prices[right];
        if (sum === target) return true;
        if (sum < target) left++;else right--;
    }
    return false;
}`,pythonCode:`def solve(prices, target):
    left, right = 0, len(prices) - 1
    while left < right:
        total = prices[left] + prices[right]
        if total == target:
            return True
        if total < target:
            left += 1
        else:
            right -= 1
    return False`,englishPseudocode:{javascript:`FUNCTION does a sorted row contain the exact fare?
    Place pointers at opposite ends
    While they refer to different entries:
        If their sum is exact, report success
        If too small, advance the low end; if too large, retreat the high end
    Report failure when no pair remains`,python:`FUNCTION does a sorted row contain the exact fare?
    Place pointers at opposite ends
    While they refer to different entries:
        If their sum is exact, report success
        If too small, advance the low end; if too large, retreat the high end
    Report failure when no pair remains`},walkthrough:`1. In [1,3,4,8] seek 7. The ends give 9, so discard 8.
2. Now 1 and 4 give 5, so discard 1.
3. The remaining ends 3 and 4 give 7. Return true.`,pythonWalkthrough:`1. In [1,3,4,8] seek 7. The ends give 9, so discard 8.
2. Now 1 and 4 give 5, so discard 1.
3. The remaining ends 3 and 4 give 7. Return true.`,explanation:"Each failed comparison removes an entry that cannot have any valid partner in the remaining interval.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of prices"},example:`prices = [1, 3, 4, 8]
target = 7
Output = true`}],n=[{args:[[1,3,4,8],7],want:!0},{args:[[4],8],want:!1},{args:[[2,2],4],want:!0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
