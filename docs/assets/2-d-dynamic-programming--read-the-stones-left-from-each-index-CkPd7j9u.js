const t="Given pile sizes in order, return the total number of stones from each index to the end. Include a final zero for the empty suffix.\n\n**Examples**\n\n```text\npiles = [2, 3]\nOutput = [5, 3, 0]\n```\n\n```text\npiles = []\nOutput = [0]\n```",e=[{title:"Read the stones left from each index",intuition:"The stones left at a pile are its stones plus everything in later piles.",approach:"Record that the empty suffix contains no stones. Return all suffix totals.",hints:["Start beyond the last pile, where the answer is known."],code:`function solve(piles) {
    const totals = Array(piles.length + 1).fill(0);
    for (let i = piles.length - 1; i >= 0; i--) {
        totals[i] = piles[i] + totals[i + 1];
    }
    return totals;
}`,pythonCode:`def solve(piles):
    totals = [0] * (len(piles) + 1)
    for i in range(len(piles) - 1, -1, -1):
        totals[i] = piles[i] + totals[i + 1]
    return totals`,englishPseudocode:{javascript:`FUNCTION Read the stones left from each index
    Record that the empty suffix contains no stones.
    Moving backward, add the current pile to the known total that follows it.
    Return all suffix totals.`,python:`FUNCTION Read the stones left from each index
    Record that the empty suffix contains no stones.
    Moving backward, add the current pile to the known total that follows it.
    Return all suffix totals.`},walkthrough:`For [2, 3], the empty tail holds 0.
The last pile adds 3. The first adds 2 to those 3. Return [5, 3, 0].`,pythonWalkthrough:`For [2, 3], the empty tail holds 0.
The last pile adds 3. The first adds 2 to those 3. Return [5, 3, 0].`,explanation:"The full game can now look up a state’s remaining stones in constant time.",timeComplexity:"O(N)",spaceComplexity:"O(N) for the returned totals",variables:{N:"Number of piles."},example:`piles = [2, 3]
Output = [5, 3, 0]`}],n=[{args:[[2,3]],want:[5,3,0]},{args:[[]],want:[0]}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
