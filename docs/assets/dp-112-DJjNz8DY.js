const n=`In [1, 3, 2, 4], both 3 and 2 can finish a length-two sequence. Count the two different length-three sequences ending at 4.

nums includes the required ending in its last slot. lengths and counts describe only the earlier positions, in order.

**Examples**

\`\`\`text
nums = [1, 3, 2, 4]
lengths = [1, 2, 2]
counts = [1, 1, 1]
Output = 2
\`\`\`

\`\`\`text
nums = [5, 4]
lengths = [1]
counts = [1]
Output = 1
\`\`\``,e=[{title:"Count two ways to tie",intuition:"Two equally good extensions through different penultimate positions produce distinct position sequences. Use the supplied lengths and counts for all positions before the last.",approach:"Use the earlier length and count arrays to score only the required final position. Combine ties from eligible predecessors.",hints:["Can two selections with different penultimate positions ever be the same position sequence?"],code:`function solve(nums, lengths, counts) {
    if (nums.length === 0) {
        return 0;
    }
    let last = nums.at(-1);
    let best = 1;
    let ways = 1;
    for (let j = 0; j < nums.length - 1; j++) {
        if (nums[j] >= last) {
            continue;
        }
        let offer = lengths[j] + 1;
        if (offer > best) {
            best = offer;
            ways = counts[j];
        } else {
            if (offer === best) {
                ways += counts[j];
            }
        }
    }
    return ways;
}`,pythonCode:`def solve(nums, lengths, counts):
    if len(nums) == 0:
        return 0
    last = nums[-1]
    best = 1
    ways = 1
    for j in range(len(nums) - 1):
        if nums[j] >= last:
            continue
        offer = lengths[j] + 1
        if offer > best:
            best = offer
            ways = counts[j]
        elif offer == best:
            ways += counts[j]
    return ways`,englishPseudocode:{javascript:`FUNCTION count longest increasing selections ending at the last value
    A lone final value gives one selection of length one
    Visit each smaller earlier value:
        Extend its supplied length
        If it establishes a better length, replace the count with its count
        If it ties the best length, add its count
    Return the count for this ending`,python:`FUNCTION count longest increasing selections ending at the last value
    A lone final value gives one selection of length one
    Visit each smaller earlier value:
        Extend its supplied length
        If it establishes a better length, replace the count with its count
        If it ties the best length, add its count
    Return the count for this ending`},walkthrough:`1. For [1,3,2,4], the earlier lengths are [1,2,2], each with count 1.
2. Ending in 1 then 4 offers length 2 and one way.
3. Ending in 3 then 4 offers length 3, replacing the old count with 1.
4. Ending in 2 then 4 also offers length 3. Add its one way and return 2.`,pythonWalkthrough:`1. For [1,3,2,4], the earlier lengths are [1,2,2], each with count 1.
2. Ending in 1 then 4 offers length 2 and one way.
3. Ending in 3 then 4 offers length 3, replacing the old count with 1.
4. Ending in 2 then 4 also offers length 3. Add its one way and return 2.`,explanation:"The penultimate index identifies a unique group of subsequences. Those groups can be added whenever they attain the same best length.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input values."},example:`nums = [1, 3, 2, 4]
lengths = [1, 2, 2]
counts = [1, 1, 1]
Output = 2`}],t=[{args:[[1,3,2,4],[1,2,2],[1,1,1]],want:2},{args:[[5,4],[1],[1]],want:1}],s={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,s as default,n as descriptionMarkdown,e as solutions};
