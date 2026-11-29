const n="Carry both lengths and counts across the whole input. Count selections by position, so [2, 2, 2] has three longest selections of length one.\n\n**Examples**\n\n```text\nnums = [2, 2, 2]\nOutput = 3\n```\n\n```text\nnums = [1, 3, 2, 4]\nOutput = 2\n```\n\n```text\nnums = []\nOutput = 0\n```",e=[{title:"Count longest increasing subsequences",intuition:"Store both the best length and how many ways attain it for each ending. Combine counts across ending positions only when their lengths reach the global maximum.",approach:"At every ending, track its best length and number of ways. Sum the counts from all endings that reach the longest length.",hints:["Once the longest length is known, which ending counts should be added?"],code:`function solve(nums) {
    let n = nums.length;
    let lengths = Array(n).fill(1);
    let counts = Array(n).fill(1);
    let best = 0;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                let offer = lengths[j] + 1;
                if (offer > lengths[i]) {
                    lengths[i] = offer;
                    counts[i] = counts[j];
                } else {
                    if (offer === lengths[i]) {
                        counts[i] += counts[j];
                    }
                }
            }
        }
        best = Math.max(best, lengths[i]);
    }
    let ways = 0;
    for (let i = 0; i < n; i++) {
        if (lengths[i] === best) {
            ways += counts[i];
        }
    }
    return ways;
}`,pythonCode:`def solve(nums):
    n = len(nums)
    lengths = [1] * n
    counts = [1] * n
    best = 0
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                offer = lengths[j] + 1
                if offer > lengths[i]:
                    lengths[i] = offer
                    counts[i] = counts[j]
                elif offer == lengths[i]:
                    counts[i] += counts[j]
        best = max(best, lengths[i])
    ways = 0
    for i in range(n):
        if lengths[i] == best:
            ways += counts[i]
    return ways`,englishPseudocode:{javascript:`FUNCTION count the longest increasing position selections
    Start each position with its one single-value selection
    For each ending, visit smaller earlier values:
        On a better extension, replace its length and count
        On an equally long extension, add the predecessor count
    Remember the longest length anywhere
    Add the counts of all endings that reach that length and return the sum`,python:`FUNCTION count the longest increasing position selections
    Start each position with its one single-value selection
    For each ending, visit smaller earlier values:
        On a better extension, replace its length and count
        On an equally long extension, add the predecessor count
    Remember the longest length anywhere
    Add the counts of all endings that reach that length and return the sum`},walkthrough:`1. Each 2 starts with length 1 and count 1.
2. The second 2 cannot extend the first because they are equal.
3. The third cannot extend either of the first two.
4. All three endings attain the best length 1. Return 1+1+1 = 3.`,pythonWalkthrough:`1. Each 2 starts with length 1 and count 1.
2. The second 2 cannot extend the first because they are equal.
3. The third cannot extend either of the first two.
4. All three endings attain the best length 1. Return 1+1+1 = 3.`,explanation:"Counting by positions makes three equal input values three distinct singleton choices, even though their displayed values agree.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"Number of input values."},example:`nums = [2, 2, 2]
Output = 3`}],t=[{args:[[2,2,2]],want:3},{args:[[1,3,2,4]],want:2},{args:[[]],want:0}],s={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,s as default,n as descriptionMarkdown,e as solutions};
