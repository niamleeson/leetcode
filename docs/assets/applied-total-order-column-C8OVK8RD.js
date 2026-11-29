const t="A table has one numeric order-amount column, supplied here as a list. Return its sum, using zero when there are no rows. This models a SQL aggregate with an explicit empty-table default.\n\n**Examples**\n\n```text\namounts = [4, 7, 2]\nOutput = 13\n```\n\n```text\namounts = []\nOutput = 0\n```",n=[{title:"Add the amounts in one order column",intuition:"One running total is enough because every row contributes to the same result.",approach:"Begin with total zero. For every amount, add it to the running total. Return the total after all rows.",hints:["Start the total at the specified empty-table result."],code:`function solve(amounts) {
    let total = 0;
    for (const amount of amounts) total += amount;
    return total;
}`,pythonCode:`def solve(amounts):
    total = 0
    for amount in amounts:
        total += amount
    return total`,englishPseudocode:{javascript:`FUNCTION Add the amounts in one order column with amounts
    Begin with total zero.
    For every amount, add it to the running total.
    Return the total after all rows.`,python:`FUNCTION Add the amounts in one order column with amounts
    Begin with total zero.
    For every amount, add it to the running total.
    Return the total after all rows.`},walkthrough:`1. Start at 0 and add the first amount, 4.
2. Add 7 to reach 11.
3. Add 2 and return 13.`,pythonWalkthrough:`1. Start at 0 and add the first amount, 4.
2. Add 7 to reach 11.
3. Add 2 and return 13.`,explanation:"The SQL expression `COALESCE(SUM(amount), 0)` applies this exercise’s empty-table rule.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of rows"},example:`amounts = [4, 7, 2]
Output = 13`}],e=[{args:[[4,7,2]],want:13},{args:[[]],want:0},{args:[[0]],want:0}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
