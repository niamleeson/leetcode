const e=`For [2, 3, 7], decide which totals up to 5 are reachable when each entry is used once.

**Examples**

\`\`\`text
nums = [2, 3, 7]
target = 5
Output = [0, 2, 3, 5]
\`\`\`

\`\`\`text
nums = [2, 2]
target = 4
Output = [0, 2, 4]
\`\`\`

\`\`\`text
nums = []
target = 2
Output = [0]
\`\`\``,t=[{title:"Find an exact subset sum",intuition:"The value at each total answers whether a selection spends exactly that much. Visiting totals in descending order lets each nonnegative input entry contribute at most once.",approach:"Mark sums reachable from an earlier smaller sum while scanning downward.",hints:["Which direction prevents reusing a number in the same pass?"],code:`function solve(nums, target) {
    const reachable = Array(target + 1).fill(false);
    reachable[0] = true;
    for (const number of nums) {
        for (let total = target; total >= number; total--) {
            if (reachable[total - number]) {
                reachable[total] = true;
            }
        }
    }
    const totals = [];
    for (let total = 0; total <= target; total++) {
        if (reachable[total]) {
            totals.push(total);
        }
    }
    return totals;
}`,pythonCode:`def solve(nums, target):
    reachable = [False] * (target + 1)
    reachable[0] = True
    for number in nums:
        for total in range(target, number - 1, -1):
            if reachable[total - number]:
                reachable[total] = True

    totals = []
    for total in range(target + 1):
        if reachable[total]:
            totals.append(total)
    return totals`,englishPseudocode:{javascript:`FUNCTION find an exact subset sum
    Mark zero reachable with an empty selection
    For each input number:
        Scan candidate totals downward
        If the smaller total before adding this number was reachable, mark this total
    Return the marked totals in ascending order`,python:`FUNCTION find an exact subset sum
    Mark zero reachable with an empty selection
    For each input number:
        Scan candidate totals downward
        If the smaller total before adding this number was reachable, mark this total
    Return the marked totals in ascending order`},walkthrough:`Start with only 0 reachable through target 5.
After processing 2, the reachable totals are 0 and 2.
For 3, total 5 can use the earlier 2, and total 3 can use zero. Reachable totals become 0, 2, 3, 5.
Seven exceeds the target. Return [0, 2, 3, 5].`,pythonWalkthrough:`Start with only 0 reachable through target 5.
After processing 2, the reachable totals are 0 and 2.
For 3, total 5 can use the earlier 2, and total 3 can use zero. Reachable totals become 0, 2, 3, 5.
Seven exceeds the target. Return [0, 2, 3, 5].`,explanation:"A reachable target records the existence of a subset regardless of which individual subset achieved it.",timeComplexity:"O((N + 1) × (T + 1))",spaceComplexity:"O(T + 1)",variables:{N:"Number of nonnegative entries.",T:"Largest target sum."},example:`nums = [2, 3, 7]
target = 5
Output = [0, 2, 3, 5]`}],a=[{args:[[2,3,7],5],want:[0,2,3,5]},{args:[[2,2],4],want:[0,2,4]},{args:[[],2],want:[0]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
