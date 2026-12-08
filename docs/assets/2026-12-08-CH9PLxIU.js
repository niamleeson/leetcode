const i=2256,e="2026-12-08",t={kind:"same-approach",summary:"Both versions evaluate every split using running sums and keep the earliest index with the smallest difference.",details:["The catalog code moves each number from a running right sum into a running left sum.","The daily code keeps the total fixed and computes the right sum by subtracting the current left sum. Both versions take linear time and constant extra space."]},n=[{title:"Compare rounded averages with a running sum",code:`var minimumAverageDifference = function(nums) {
    const total = nums.reduce((sum, value) => sum + value, 0);
    let leftSum = 0;
    let bestIndex = 0;
    let bestDifference = Infinity;

    for (let i = 0; i < nums.length; i++) {
        leftSum += nums[i];
        const rightCount = nums.length - i - 1;
        const leftAverage = Math.floor(leftSum / (i + 1));
        const rightAverage = rightCount === 0
            ? 0
            : Math.floor((total - leftSum) / rightCount);
        const difference = Math.abs(leftAverage - rightAverage);

        if (difference < bestDifference) {
            bestDifference = difference;
            bestIndex = i;
        }
    }

    return bestIndex;
};`,pythonCode:`class Solution:
    def minimumAverageDifference(self, nums: list[int]) -> int:
        total = sum(nums)
        left_sum = 0
        best_index = 0
        best_difference = float('inf')

        for i, value in enumerate(nums):
            left_sum += value
            right_count = len(nums) - i - 1
            left_average = left_sum // (i + 1)
            right_average = (total - left_sum) // right_count if right_count else 0
            difference = abs(left_average - right_average)

            if difference < best_difference:
                best_difference = difference
                best_index = i

        return best_index`,intuition:"Imagine placing a divider just after the current number. Each time the divider moves right, one number joins the left side. Once you know the total, subtracting the running left sum gives the sum still on the right.",approach:"Add up the array once. Scan it again, including the current number in the left sum before computing either average. Round each side’s average down separately and use zero for an empty right side. Save the current index only when the absolute difference improves.",hints:["If the divider sits just after index i, how many numbers belong to each side?","Suppose you know the sum of the entire array and the sum up to index i. How could you find the right side’s sum in one subtraction?","Round each average down before comparing them. What should happen to the saved index when two differences are equal?"],englishPseudocode:{javascript:`FUNCTION find the earliest index with the smallest average difference
    Add all the numbers to get the total
    Start the left sum at zero and the best index at zero
    Start the best difference at infinity

    Visit each index from left to right
        Add the current number to the left sum
        Count how many numbers follow this index
        Divide the left sum by the number of elements up to and including this index, rounding down
        If there are numbers on the right
            Subtract the left sum from the total to get the right sum
            Divide the right sum by the number on the right, rounding down
        Otherwise use zero as the right average

        Take the absolute difference between the two rounded averages
        If this difference is smaller than the best so far
            Save the difference and the current index

    Return the saved index`,python:`CLASS Solution
    FUNCTION find the earliest index with the smallest average difference
        Add all the numbers to get the total
        Start the left sum at zero and the best index at zero
        Start the best difference at infinity

        Visit each index from left to right
            Add the current number to the left sum
            Count how many numbers follow this index
            Divide the left sum by the number of elements up to and including this index, rounding down
            If there are numbers on the right
                Subtract the left sum from the total to get the right sum
                Divide the right sum by the number on the right, rounding down
            Otherwise use zero as the right average

            Take the absolute difference between the two rounded averages
            If this difference is smaller than the best so far
                Save the difference and the current index

        Return the saved index`},explanation:`At index i the left sum includes exactly the first i + 1 numbers. The remaining numbers sum to the total minus that left sum. This gives both sums for the current split, so each step takes only two average calculations and a comparison. At the final index the right side has zero elements and its average is defined as zero.

The saved index always holds the smallest difference seen so far. When the current difference equals that record, keeping the saved index preserves the earliest occurrence. By the end, every possible split has been checked.`,timeComplexity:"O(N)",spaceComplexity:"O(1) auxiliary space",variables:{N:"number of values in the input array"},timeComplexityBreakdown:{variables:"N is the length of the input array.",phases:[{label:"Add all N values to find the total",cost:"O(N)"},{label:"Check N splits using a fixed number of arithmetic operations per split",cost:"O(N)"}],simplifications:["O(N) + O(N) = O(N)."],note:"Both passes reuse the input array. Only a fixed number of sums, averages, counts, and indices are stored."},example:`nums = [1, 4, 3, 3]
Output = 1`,walkthrough:`Use [1, 4, 3, 3]. The total is 11. The left sum starts at 0.

1. At index 0, add 1 to the left sum. The left average is 1. The right sum is 10 across three numbers, so its average rounds down to 3. The difference is 2. Save index 0.
2. At index 1, add 4. The left sum is 5 across two numbers, so 2.5 rounds down to 2. The two remaining numbers sum to 6 and average 3. The difference falls to 1. Save index 1.
3. At index 2, add 3. The left sum is 8 across three numbers, so the left average rounds down to 2. The only number on the right is 3. The difference is 1 again. Keep the earlier index 1.
4. At index 3, add the last 3. The left average rounds down from 11 ÷ 4 to 2. The right side is empty, so its average is 0. The difference is 2. Return the saved index 1.

The final index can also win. With [0, 1], index 0 has averages 0 and 1, giving a difference of 1. At index 1, the left average rounds down from one half to 0 and the empty right side averages 0. The difference improves to 0, so return index 1.`,pythonWalkthrough:`Use [1, 4, 3, 3]. The total is 11. The left sum starts at 0.

1. At index 0, add 1 to the left sum. The left average is 1. The right sum is 10 across three numbers, so its average rounds down to 3. The difference is 2. Save index 0.
2. At index 1, add 4. The left sum is 5 across two numbers, so 2.5 rounds down to 2. The two remaining numbers sum to 6 and average 3. The difference falls to 1. Save index 1.
3. At index 2, add 3. The left sum is 8 across three numbers, so the left average rounds down to 2. The only number on the right is 3. The difference is 1 again. Keep the earlier index 1.
4. At index 3, add the last 3. The left average rounds down from 11 ÷ 4 to 2. The right side is empty, so its average is 0. The difference is 2. Return the saved index 1.

The final index can also win. With [0, 1], index 0 has averages 0 and 1, giving a difference of 1. At index 1, the left average rounds down from one half to 0 and the empty right side averages 0. The difference improves to 0, so return index 1.`}],s={id:2256,date:e,comparison:t,solutions:n};export{t as comparison,e as date,s as default,i as id,n as solutions};
