const n="Return the row after each bottom-up merge-sort pass. Begin with sorted runs of one entry. In each pass merge adjacent runs, doubling the run width. An unpaired final run carries forward. Return no snapshots for a row of length zero or one.\n\n**Examples**\n\n```text\nnums = [4, 2, 3, 1, 5]\nOutput = [[2, 4, 1, 3, 5], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5]]\n```\n\n```text\nnums = [9]\nOutput = []\n```",e=[{args:[[4,2,3,1,5]],want:[[2,4,1,3,5],[1,2,3,4,5],[1,2,3,4,5]]},{args:[[9]],want:[]}],t=[{title:"Double the sorted run width until the row is sorted",intuition:"Every one-entry run is sorted. Merging each neighboring pair establishes the same condition for runs twice as wide.",approach:"Begin with one-entry runs and no snapshots. While more than one run remains. Return the snapshots.",hints:["How do you keep either cursor from entering the next pair of runs?"],code:`function solve(nums) {
    const passes = [];
    for (let width = 1; width < nums.length; width *= 2) {
        const out = [];
        for (let start = 0; start < nums.length; start += 2 * width) {
            const mid = Math.min(start + width, nums.length);
            const end = Math.min(start + 2 * width, nums.length);
            let i = start;
            let j = mid;
            while (i < mid || j < end) {
                if (j === end || (i < mid && nums[i] <= nums[j])) out.push(nums[i++]);
                else out.push(nums[j++]);
            }
        }
        passes.push(out);
        nums = out;
    }
    return passes;
}`,pythonCode:`def solve(nums):
    passes = []
    width = 1
    while width < len(nums):
        out = []
        for start in range(0, len(nums), 2 * width):
            mid = min(start + width, len(nums))
            end = min(start + 2 * width, len(nums))
            i, j = start, mid
            while i < mid or j < end:
                if j == end or (i < mid and nums[i] <= nums[j]):
                    out.append(nums[i])
                    i += 1
                else:
                    out.append(nums[j])
                    j += 1
        passes.append(out)
        nums = out
        width *= 2
    return passes`,englishPseudocode:{javascript:`FUNCTION double the sorted run width until the row is sorted
    Begin with one-entry runs and no snapshots
    While more than one run remains:
        Visit each adjacent pair and locate its middle and end within the row
        Repeatedly take the smaller available front until both runs are exhausted
        Save the completed pass and double the width
    Return the snapshots`,python:`FUNCTION double the sorted run width until the row is sorted
    Begin with one-entry runs and no snapshots
    While more than one run remains:
        Visit each adjacent pair and locate its middle and end within the row
        Repeatedly take the smaller available front until both runs are exhausted
        Save the completed pass and double the width
    Return the snapshots`},walkthrough:`1. For [4,2,3,1,5], merge singleton pairs [4],[2] and [3],[1], then carry [5]. Save [2,4,1,3,5].
2. Merge [2,4] with [1,3] and carry [5]. Save [1,2,3,4,5].
3. Merge that four-entry run with [5]. Save [1,2,3,4,5] and stop.`,pythonWalkthrough:`1. For [4,2,3,1,5], merge singleton pairs [4],[2] and [3],[1], then carry [5]. Save [2,4,1,3,5].
2. Merge [2,4] with [1,3] and carry [5]. Save [1,2,3,4,5].
3. Merge that four-entry run with [5]. Save [1,2,3,4,5] and stop.`,explanation:"The two cursors advance once per output entry. Taking from the left run on equality preserves the input order of ties.",timeComplexity:"O(N log(N + 1))",spaceComplexity:"O(N log(N + 1))",variables:{N:"number of entries; space includes the requested snapshots"},example:`nums = [4, 2, 3, 1, 5]
Output = [[2, 4, 1, 3, 5], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5]]`}],s={descriptionMarkdown:n,cases:e,solutions:t};export{e as cases,s as default,n as descriptionMarkdown,t as solutions};
