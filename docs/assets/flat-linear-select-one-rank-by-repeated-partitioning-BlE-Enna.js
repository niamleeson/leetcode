const e=`Find the value at zero-based ascending rank in a nonempty integer row. Use repeated three-way partitioning, without sorting. Repeated values occupy separate ranks.

**Examples**

\`\`\`text
nums = [4, 2, 2, 5, 3]
rank = 3
Output = 4
\`\`\`

\`\`\`text
nums = [8, 8, 8]
rank = 1
Output = 8
\`\`\``,n=[{args:[[4,2,2,5,3],3],want:4},{args:[[8,8,8],1],want:8}],a=[{title:"Select one rank by repeated partitioning",intuition:"Once the smaller, equal and larger groups are known, only one group can contain the desired rank. Removing complete groups changes the rank inside the surviving group.",approach:"Start with all candidates. Choose a pivot and gather smaller and larger values, counting equal copies. If the desired rank is in the smaller group, repeat there. If it falls among the equal copies, return the pivot. Otherwise remove the smaller and equal ranks and repeat in the larger group.",hints:["If two smaller values and three equal values precede a larger candidate, how many ranks disappear?"],code:`function solve(nums, rank) {
    while (true) {
        let pivot = nums[Math.floor(nums.length / 2)];
        let lower = [];
        let higher = [];
        let equal = 0;
        for (const value of nums) {
            if ((value < pivot)) {
                lower.push(value);
            } else {
                if ((value > pivot)) {
                    higher.push(value);
                } else {
                    equal += 1;
                }
            }
        }
        if ((rank < lower.length)) {
            nums = lower;
        } else {
            if ((rank < (lower.length + equal))) {
                return pivot;
            } else {
                rank -= (lower.length + equal);
                nums = higher;
            }
        }
    }
}`,pythonCode:`def solve(nums, rank):
    while True:
        pivot = nums[len(nums) // 2]
        lower = []
        higher = []
        equal = 0
        for value in nums:
            if value < pivot:
                lower.append(value)
            elif value > pivot:
                higher.append(value)
            else:
                equal += 1
        if rank < len(lower):
            nums = lower
        elif rank < len(lower) + equal:
            return pivot
        else:
            rank -= len(lower) + equal
            nums = higher`,englishPseudocode:{javascript:`FUNCTION select one rank by repeated partitioning
    Start with all candidates
    Choose a pivot and gather smaller and larger values, counting equal copies
    If the desired rank is in the smaller group, repeat there
    If it falls among the equal copies, return the pivot
    Otherwise remove the smaller and equal ranks and repeat in the larger group`,python:`FUNCTION select one rank by repeated partitioning
    Start with all candidates
    Choose a pivot and gather smaller and larger values, counting equal copies
    If the desired rank is in the smaller group, repeat there
    If it falls among the equal copies, return the pivot
    Otherwise remove the smaller and equal ranks and repeat in the larger group`},walkthrough:`1. In [4,2,2,5,3], find rank 3. The middle pivot 2 has zero smaller entries, two equal copies and larger entries [4,5,3].
2. Rank 3 belongs in the larger group at local rank 1. Pivot 5 leaves [4,3] smaller; rank 1 stays there.
3. Pivot 3 has one equal copy. Go to [4] at rank 0 and return 4.`,pythonWalkthrough:`1. In [4,2,2,5,3], find rank 3. The middle pivot 2 has zero smaller entries, two equal copies and larger entries [4,5,3].
2. Rank 3 belongs in the larger group at local rank 1. Pivot 5 leaves [4,3] smaller; rank 1 stays there.
3. Pivot 3 has one equal copy. Go to [4] at rank 0 and return 4.`,explanation:"The equal group removes at least the pivot on each iteration. A fixed middle-position pivot can still lead to quadratic time when partitions are repeatedly unbalanced.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"number of candidates; worst-case time and maximum live auxiliary storage"},example:`nums = [4, 2, 2, 5, 3]
rank = 3
Output = 4`}],t={descriptionMarkdown:e,cases:n,solutions:a};export{n as cases,t as default,e as descriptionMarkdown,a as solutions};
