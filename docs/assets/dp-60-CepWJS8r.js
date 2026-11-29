const e="Use your exact-sum solver on [1, 5, 6]. Find one group totaling half the overall sum. Then decide what an odd overall sum implies.\n\n**Examples**\n\n```text\nnums = [1, 5, 6]\nOutput = [1, 5]\n```\n\n```text\nnums = [1, 2]\nOutput = null\n```\n\n```text\nnums = [2, 2]\nOutput = [2]\n```",n=[{title:"Split into two equal groups",intuition:"Equal sums must each be half the total. Save the number that first reaches each exact amount so one group can be returned. Inputs are positive integers. Null marks an impossible partition.",approach:"Reach half the sum using each number once and record how newly reachable sums were formed.",hints:["What total must each of two equal groups have?"],code:`function solve(nums) {
    const total = nums.reduce((total, value) => total + value, 0);
    if (total % 2 !== 0) {
        return null;
    }
    const target = Math.floor(total / 2);
    const previous = Array(target + 1).fill(null);
    previous[0] = 0;
    for (const number of nums) {
        for (let amount = target; amount >= number; amount--) {
            if (previous[amount] === null && previous[amount - number] !== null) {
                previous[amount] = number;
            }
        }
    }
    if (previous[target] === null) {
        return null;
    }
    const group = [];
    let amount = target;
    while (amount > 0) {
        let number = previous[amount];
        group.push(number);
        amount -= number;
    }
    group.reverse();
    return group;
}`,pythonCode:`def solve(nums):
    total = sum(nums)
    if total % 2 != 0:
        return None
    target = total // 2
    previous = [None] * (target + 1)
    previous[0] = 0
    for number in nums:
        for amount in range(target, number - 1, -1):
            if previous[amount] is None and previous[amount - number] is not None:
                previous[amount] = number
    if previous[target] is None:
        return None
    group = []
    amount = target
    while amount > 0:
        number = previous[amount]
        group.append(number)
        amount -= number
    group.reverse()
    return group`,englishPseudocode:{javascript:`FUNCTION split into two equal groups
    Add the input numbers and reject an odd total
    Mark the empty sum as reachable
    For each number, visit candidate sums downward through half the total
        When it reaches a new sum from a reachable remainder, record the number
    If half the total was never reached, return no partition
    Follow the recorded numbers back to zero and return the group in input order`,python:`FUNCTION split into two equal groups
    Add the input numbers and reject an odd total
    Mark the empty sum as reachable
    For each number, visit candidate sums downward through half the total
        When it reaches a new sum from a reachable remainder, record the number
    If half the total was never reached, return no partition
    Follow the recorded numbers back to zero and return the group in input order`},walkthrough:`[1, 5, 6] totals 12, so aim for 6.
Using 1 first reaches 1. Using 5 then reaches 6 from 1 and reaches 5 from zero.
Using 6 leaves the already recorded choice for 6 intact.
Read back 5 at 6, then 1 at 1. In input order the group is [1, 5]; the remaining 6 has the same sum.`,pythonWalkthrough:`[1, 5, 6] totals 12, so aim for 6.
Using 1 first reaches 1. Using 5 then reaches 6 from 1 and reaches 5 from zero.
Using 6 leaves the already recorded choice for 6 intact.
Read back 5 at 6, then 1 at 1. In input order the group is [1, 5]; the remaining 6 has the same sum.`,explanation:"The complement of a half-total group automatically has the same sum.",timeComplexity:"O((N + 1) × (T + 1))",spaceComplexity:"O(T + 1)",variables:{N:"Number of positive integers.",T:"Half their total, rounded down."},example:`nums = [1, 5, 6]
Output = [1, 5]`}],t=[{args:[[1,5,6]],want:[1,5]},{args:[[1,2]],want:null},{args:[[2,2]],want:[2]},{args:[[1,5]],want:null}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
