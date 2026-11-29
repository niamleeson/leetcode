const t=`With coin values 1 and 2, list the three sequences paying exactly 3.

**Examples**

\`\`\`text
coins = [1, 2]
total = 3
Output = [[1, 1, 1], [1, 2], [2, 1]]
\`\`\`

\`\`\`text
coins = [2]
total = 3
Output = []
\`\`\`

\`\`\`text
coins = [2]
total = 0
Output = [[]]
\`\`\``,n=[{title:"List the ordered payments",intuition:"Trying each positive denomination at every position visits every ordered payment once when coins are distinct. Save a finished path before undoing any choice.",approach:"Try every fitting next coin at every prefix and copy routes that finish exactly.",hints:["Could the same coins in a different order follow a different first branch?"],code:`function solve(coins, total) {
    const routes = [];
    const path = [];
    function visit(left) {
        if (left === 0) {
            routes.push(path.slice());
            return;
        }
        for (const coin of coins) {
            if (coin <= left) {
                path.push(coin);
                visit(left - coin);
                path.pop();
            }
        }
    }
    visit(total);
    return routes;
}`,pythonCode:`def solve(coins, total):
    routes = []
    path = []
    def visit(left):
        if left == 0:
            routes.append(path.copy())
            return
        for coin in coins:
            if coin <= left:
                path.append(coin)
                visit(left - coin)
                path.pop()
    visit(total)
    return routes`,englishPseudocode:{javascript:`FUNCTION list the ordered payments
    Start with an empty payment
    FUNCTION complete the amount left
        If nothing remains, save a copy and finish this branch
        For each denomination that fits:
            Choose that coin, explore the remainder, then undo it
    Explore from the requested total and return all saved payments`,python:`FUNCTION list the ordered payments
    Start with an empty payment
    FUNCTION complete the amount left
        If nothing remains, save a copy and finish this branch
        For each denomination that fits:
            Choose that coin, explore the remainder, then undo it
    Explore from the requested total and return all saved payments`},walkthrough:`At total 3 with [1, 2], choose 1, then 1, then 1. Save [1, 1, 1]. Undo choices to prefix [1].
Choose 2 next and save [1, 2]. Undo back to the empty payment.
Start instead with 2, then 1, and save [2, 1].
Return [[1, 1, 1], [1, 2], [2, 1]].`,pythonWalkthrough:`At total 3 with [1, 2], choose 1, then 1, then 1. Save [1, 1, 1]. Undo choices to prefix [1].
Choose 2 next and save [1, 2]. Undo back to the empty payment.
Start instead with 2, then 1, and save [2, 1].
Return [[1, 1, 1], [1, 2], [2, 1]].`,explanation:"Restoring the prefix after each trial lets the next denomination start from the same partial payment.",timeComplexity:"O(K × V + L + 1)",spaceComplexity:"O(T + L + 1)",variables:{K:"Number of positive denominations.",V:"Number of recursive calls.",L:"Total number of stored coins across completed payments.",T:"Target amount, which bounds recursion depth."},example:`coins = [1, 2]
total = 3
Output = [[1, 1, 1], [1, 2], [2, 1]]`}],e=[{args:[[1,2],3],want:[[1,1,1],[1,2],[2,1]]},{args:[[2],3],want:[]},{args:[[2],0],want:[[]]}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
