const e=`Classify every pile size through n. A move wins if it can leave the opponent a losing pile.

n is a nonnegative whole number. Return a list of Boolean outcomes for pile sizes zero through n.

**Examples**

\`\`\`text
n = 5
Output = [false, true, true, false, true, true]
\`\`\`

\`\`\`text
n = 0
Output = [false]
\`\`\``,n=[{title:"Winning and losing piles",intuition:"Taking one or two stones only leads to smaller piles. Compute those outcomes first, then look for a move that passes a losing pile to the opponent.",approach:"Build the win-or-lose answer for each larger pile from the results of smaller piles.",hints:["Can the current player leave a pile already classified as losing?"],code:`function solve(n) {
    const win = Array(n + 1).fill(false);
    for (let size = 1; size <= n; size++) {
        const takeOne = !win[size - 1];
        const takeTwo = size >= 2 && !win[size - 2];
        win[size] = takeOne || takeTwo;
    }
    return win;
}`,pythonCode:`def solve(n):
    win = [False] * (n + 1)
    for size in range(1, n + 1):
        takeOne = not win[size - 1]
        takeTwo = size >= 2 and not win[size - 2]
        win[size] = takeOne or takeTwo
    return win`,englishPseudocode:{javascript:`FUNCTION winning and losing piles
    Mark zero stones as losing because the player cannot move
    For each larger pile from smallest to largest:
        Try each allowed removal that fits in the pile
        Mark it winning if any removal leaves a losing pile
    Return all pile outcomes in order`,python:`FUNCTION winning and losing piles
    Mark zero stones as losing because the player cannot move
    For each larger pile from smallest to largest:
        Try each allowed removal that fits in the pile
        Mark it winning if any removal leaves a losing pile
    Return all pile outcomes in order`},walkthrough:`Through 5 stones: 0 loses; 1 and 2 can empty the pile and win.
From 3 the only remainders are 2 and 1, both winning, so 3 loses.
Pile 4 can leave 3 by taking one and pile 5 can leave 3 by taking two.
Return [false,true,true,false,true,true].`,pythonWalkthrough:`Through 5 stones: 0 loses; 1 and 2 can empty the pile and win.
From 3 the only remainders are 2 and 1, both winning, so 3 loses.
Pile 4 can leave 3 by taking one and pile 5 can leave 3 by taking two.
Return [false,true,true,false,true,true].`,explanation:"Every move reduces the pile, so increasing pile size is a legal order.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"largest pile size classified"},example:`n = 5
Output = [false, true, true, false, true, true]`}],a=[{args:[5],want:[!1,!0,!0,!1,!0,!0]},{args:[0],want:[!1]}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
