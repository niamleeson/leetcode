const e="Transactions are signed amounts for one account in chronological order. Start with balance zero. Return the balance after each transaction, in the same order. This models an ordered SUM window.\n\n**Examples**\n\n```text\nchanges = [3, -2, 4]\nOutput = [3, 1, 5]\n```\n\n```text\nchanges = []\nOutput = []\n```",n=[{title:"Record the balance beside every row",intuition:"Each ordered row contributes one change to everything credited or debited so far.",approach:"Start the balance at zero and start with no reported balances. For each transaction in order: Apply the change to the previous balance. Record the resulting balance beside this transaction. Return all balances.",hints:["Keep one output for every transaction, even a change of zero."],code:`function solve(changes) {
    let balance = 0;
    const balances = [];
    for (const change of changes) {
        balance += change;
        balances.push(balance);
    }
    return balances;
}`,pythonCode:`def solve(changes):
    balance = 0
    balances = []
    for change in changes:
        balance += change
        balances.append(balance)
    return balances`,englishPseudocode:{javascript:`FUNCTION Record the balance beside every row with changes
    Start the balance at zero and start with no reported balances.
    For each transaction in order:
        Apply the change to the previous balance.
        Record the resulting balance beside this transaction.
    Return all balances.`,python:`FUNCTION Record the balance beside every row with changes
    Start the balance at zero and start with no reported balances.
    For each transaction in order:
        Apply the change to the previous balance.
        Record the resulting balance beside this transaction.
    Return all balances.`},walkthrough:`1. Add 3 to the initial 0 and record 3.
2. Subtract 2 and record 1.
3. Add 4 and record 5. Return [3, 1, 5].`,pythonWalkthrough:`1. Add 3 to the initial 0 and record 3.
2. Subtract 2 and record 1.
3. Add 4 and record 5. Return [3, 1, 5].`,explanation:"The SQL frame `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` includes exactly the prefix ending at the row being reported.",timeComplexity:"O(N)",spaceComplexity:"O(N) including the output",variables:{N:"number of transactions"},example:`changes = [3, -2, 4]
Output = [3, 1, 5]`}],a=[{args:[[3,-2,4]],want:[3,1,5]},{args:[[]],want:[]},{args:[[-1]],want:[-1]}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
