const e="Write `solve(nums)` for a nonempty array of positive integers. Each original occurrence may stay as it is or increase by one. Return the maximum count of selected occurrences that can sort into a sequence of distinct consecutive integers. Selected indices can be anywhere in the input.\n\n**Examples**\n\n```text\nnums = [4,2,2,1]\nOutput = 4\n```\n\n```text\nnums = [3,3,3]\nOutput = 2\n```",n={question:"Why would sorting before processing help? If several chains share an ending value, what information must survive?",answer:"In sorted input, earlier smaller values can fill earlier slots. Equal originals can be ordered with the unchanged copy before the incremented one. Only the longest chain per ending value can improve a later continuation."},t=[{title:"Build a consecutive chain after increments",intuition:"A chain ending at 7 can use an original 7 or an incremented 6. Once it reaches 7, future continuations care about its length and endpoint.",approach:"Sort a copy. For each x, save the old lengths at x − 1 and x. Update the best lengths ending at x and x + 1 while allowing old chains to survive. Record the largest length reached.",hints:["A chain that ends at 12 needs an 11 immediately before it. Which original value can become that 12?","What happens on [5] if the increment branch reads the freshly updated state for 5?"],explanation:"For originals a < b, a + 1 ≤ b, so any feasible selected values can follow the sorted original order. Equal originals can be processed in either order. Each update considers skipping the occurrence or using it in either allowed form. Longer chains with the same endpoint dominate shorter ones.",code:`function solve(nums) {
    const bestAt = new Map();
    let longest = 0;
    for (const x of [...nums].sort((a, b) => a - b)) {
        const before = bestAt.get(x - 1) ?? 0;
        const same = bestAt.get(x) ?? 0;
        const keep = Math.max(same, before + 1);
        const raise = Math.max(bestAt.get(x + 1) ?? 0, same + 1);
        bestAt.set(x, keep);
        bestAt.set(x + 1, raise);
        longest = Math.max(longest, keep, raise);
    }
    return longest;
}`,pythonCode:`def solve(nums):
    best_at = {}
    longest = 0
    for x in sorted(nums):
        before = best_at.get(x - 1, 0)
        same = best_at.get(x, 0)
        keep = max(same, before + 1)
        raise_length = max(best_at.get(x + 1, 0), same + 1)
        best_at[x] = keep
        best_at[x + 1] = raise_length
        longest = max(longest, keep, raise_length)
    return longest`,englishPseudocode:{javascript:`FUNCTION build a consecutive chain after increments
    Read the occurrences in ascending order
        Save the old chain lengths ending one below and at the current value
        Try leaving the value alone or incrementing it, reusing only old lengths
        Preserve the longest lengths at both endpoints and update the overall best
    Return the overall best`,python:`FUNCTION build a consecutive chain after increments
    Read the occurrences in ascending order
        Save the old chain lengths ending one below and at the current value
        Try leaving the value alone or incrementing it, reusing only old lengths
        Preserve the longest lengths at both endpoints and update the overall best
    Return the overall best`},walkthrough:`1. Sort [4, 2, 2, 1] into [1, 2, 2, 4]. The 1 establishes singletons ending at 1 and 2.
2. The first 2 extends [1] to [1, 2]. The second 2 can now become 3 after that chain.
3. Keep 4 and append it to [1, 2, 3]. Return 4.`,pythonWalkthrough:`1. Sort [4, 2, 2, 1] into [1, 2, 2, 4]. The 1 establishes singletons ending at 1 and 2.
2. The first 2 extends [1] to [1, 2]. The second 2 can now become 3 after that chain.
3. Keep 4 and append it to [1, 2, 3]. Return 4.`,timeComplexity:"O(n log n)",spaceComplexity:"O(n)",variables:{n:"number of original occurrences"},example:`nums = [4,2,2,1]
Output = 4`}],a=[{args:[[4,2,2,1]],want:4},{args:[[3,3,3]],want:2},{args:[[7]],want:1},{args:[[1,5,9]],want:1},{args:[[3,2,2,1,6,5]],want:6}],s={descriptionMarkdown:e,designCheck:n,solutions:t,cases:a};export{a as cases,s as default,e as descriptionMarkdown,n as designCheck,t as solutions};
