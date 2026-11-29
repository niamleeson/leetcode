const e=`Save which predecessor produced each length and follow the links backward to recover one longest sequence.

If several longest subsequences exist, keep the earliest predecessor and ending that achieve a new length.

**Examples**

\`\`\`text
nums = [3, 1, 2, 4]
Output = [1, 2, 4]
\`\`\`

\`\`\`text
nums = [5, 4]
Output = [5]
\`\`\`

\`\`\`text
nums = []
Output = []
\`\`\``,n=[{title:"Return an increasing subsequence",intuition:"Alongside the best length at an ending, keep the predecessor that produced that length. Following those links recovers actual input positions.",approach:"Save a predecessor whenever a length improves. Starting from the best ending, follow predecessors until there is no earlier choice.",hints:["Which earlier index explains the saved length increase?"],code:`function solve(nums) {
    let n = nums.length;
    if (n === 0) {
        return [];
    }
    let lengths = Array(n).fill(1);
    let prev = Array(n).fill(-1);
    let end = 0;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i] && lengths[j] + 1 > lengths[i]) {
                lengths[i] = lengths[j] + 1;
                prev[i] = j;
            }
        }
        if (lengths[i] > lengths[end]) {
            end = i;
        }
    }
    let path = [];
    while (end !== -1) {
        path.push(nums[end]);
        end = prev[end];
    }
    path.reverse();
    return path;
}`,pythonCode:`def solve(nums):
    n = len(nums)
    if n == 0:
        return []
    lengths = [1] * n
    prev = [-1] * n
    end = 0
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i] and lengths[j] + 1 > lengths[i]:
                lengths[i] = lengths[j] + 1
                prev[i] = j
        if lengths[i] > lengths[end]:
            end = i
    path = []
    while end != -1:
        path.append(nums[end])
        end = prev[end]
    path.reverse()
    return path`,englishPseudocode:{javascript:`FUNCTION return a longest increasing subsequence
    For empty input return an empty selection
    Give each position length one and no predecessor
    For each ending position:
        Try each smaller earlier value
        Save its position when extending it improves the ending length
        Remember the position with the longest ending
    Walk backward from that ending through its predecessors
    Reverse the collected values and return them`,python:`FUNCTION return a longest increasing subsequence
    For empty input return an empty selection
    Give each position length one and no predecessor
    For each ending position:
        Try each smaller earlier value
        Save its position when extending it improves the ending length
        Remember the position with the longest ending
    Walk backward from that ending through its predecessors
    Reverse the collected values and return them`},walkthrough:`1. At 3 and 1 the lengths are both 1 and neither has a predecessor.
2. At 2, save the earlier 1 as its predecessor for length 2.
3. At 4, earlier 3 gives length 2. Earlier 2 improves this to 3, so save 2 as its predecessor.
4. Follow the values 4, 2, 1 backward. Reverse them and return [1,2,4].`,pythonWalkthrough:`1. At 3 and 1 the lengths are both 1 and neither has a predecessor.
2. At 2, save the earlier 1 as its predecessor for length 2.
3. At 4, earlier 3 gives length 2. Earlier 2 improves this to 3, so save 2 as its predecessor.
4. Follow the values 4, 2, 1 backward. Reverse them and return [1,2,4].`,explanation:"The links refer to actual earlier indices and their values are smaller, so reversing the recovered chain preserves both requirements of a subsequence.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"Number of input values."},example:`nums = [3, 1, 2, 4]
Output = [1, 2, 4]`}],t=[{args:[[3,1,2,4]],want:[1,2,4]},{args:[[5,4]],want:[5]},{args:[[]],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
