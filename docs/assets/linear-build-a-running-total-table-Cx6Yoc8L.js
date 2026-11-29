const t="Return the total before the first value and after each value in nums. The first entry should be zero.\n\n**Examples**\n\n```text\nnums = [4, -1, 2]\nOutput = [0, 4, 3, 5]\n```\n\n```text\nnums = []\nOutput = [0]\n```",n=[{title:"Build a running total table",intuition:"The previous total has already counted everything to the left of the next value.",approach:"Start the table with zero and extend it by adding one new value at a time.",hints:["Which total should represent an empty prefix?"],code:`function solve(nums) {
    const totals = [0];
    let sum = 0;
    for (const n of nums) {
        sum += n;
        totals.push(sum);
    }
    return totals;
}`,pythonCode:`def solve(nums):
    totals = [0]
    total = 0
    for n in nums:
        total += n
        totals.append(total)
    return totals`,englishPseudocode:{javascript:`FUNCTION build a running total table
    Record zero before reading any values
    For each value:
        Add it to the running total
        Record the new total
    Return the whole table`,python:`FUNCTION build a running total table
    Record zero before reading any values
    For each value:
        Add it to the running total
        Record the new total
    Return the whole table`},walkthrough:`1. For [4, -1, 2], record 0 first.
2. Add 4 to record 4, add -1 to record 3, and add 2 to record 5.
3. Return [0, 4, 3, 5].`,pythonWalkthrough:`1. For [4, -1, 2], record 0 first.
2. Add 4 to record 4, add -1 to record 3, and add 2 to record 5.
3. Return [0, 4, 3, 5].`,explanation:"Entry i counts exactly the first i values. Two entries can therefore isolate the sum lying between them.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of input values"},example:`nums = [4, -1, 2]
Output = [0, 4, 3, 5]`}],e=[{args:[[4,-1,2]],want:[0,4,3,5]},{args:[[]],want:[0]},{args:[[0,0]],want:[0,0,0]}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
