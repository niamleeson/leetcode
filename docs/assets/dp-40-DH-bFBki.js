const e="Follow the winning choices for [4, 5, 4]. Return the first and third house.\n\n**Examples**\n\n```text\nhouses = [4, 5, 4]\nOutput = [0, 2]\n```\n\n```text\nhouses = [1, 5, 1]\nOutput = [1]\n```\n\n```text\nhouses = []\nOutput = []\n```",n=[{title:"Recover the houses selected",intuition:"A take worth more than skipping belongs to the chosen optimum. Return zero-based positions, skipping the current house on ties.",approach:"Fill suffix totals, then compare take and skip while walking forward to select positions.",hints:["How can you tell that skipping would sacrifice some value?"],code:`function solve(houses) {
    const best = Array(houses.length + 2).fill(0);
    for (let i = houses.length - 1; i >= 0; i--) {
        const skip = best[i + 1];
        const take = houses[i] + best[i + 2];
        best[i] = Math.max(skip, take);
    }
    const chosen = [];
    let i = 0;
    while (i < houses.length) {
        if (houses[i] + best[i + 2] > best[i + 1]) {
            chosen.push(i);
            i += 2;
        } else {
            i += 1;
        }
    }
    return chosen;
}`,pythonCode:`def solve(houses):
    best = [0] * (len(houses) + 2)
    for i in range(len(houses) - 1, -1, -1):
        skip = best[i + 1]
        take = houses[i] + best[i + 2]
        best[i] = max(skip, take)

    chosen = []
    i = 0
    while i < len(houses):
        if houses[i] + best[i + 2] > best[i + 1]:
            chosen.append(i)
            i += 2
        else:
            i += 1
    return chosen`,englishPseudocode:{javascript:`FUNCTION recover the houses selected
    Fill the best suffix totals backward using take or skip
    Start at the first house with no selections
    While there are houses left:
        If taking beats skipping, save its position and pass its neighbor
        Otherwise move one house ahead
    Return the selected positions`,python:`FUNCTION recover the houses selected
    Fill the best suffix totals backward using take or skip
    Start at the first house with no selections
    While there are houses left:
        If taking beats skipping, save its position and pass its neighbor
        Otherwise move one house ahead
    Return the selected positions`},walkthrough:`For [4, 5, 4] the suffix totals from right to left are 4, 5 and 8.
At index 0, taking earns 8 and skipping earns 5. Record 0 and jump to 2.
At index 2 taking earns 4 and skipping earns zero. Record 2.
Return [0, 2].`,pythonWalkthrough:`For [4, 5, 4] the suffix totals from right to left are 4, 5 and 8.
At index 0, taking earns 8 and skipping earns 5. Record 0 and jump to 2.
At index 2 taking earns 4 and skipping earns zero. Record 2.
Return [0, 2].`,explanation:"Each chosen house contributes exactly the improvement modeled by its recurrence; jumping past its neighbor preserves legality.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"Number of houses."},example:`houses = [4, 5, 4]
Output = [0, 2]`}],s=[{args:[[4,5,4]],want:[0,2]},{args:[[1,5,1]],want:[1]},{args:[[]],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
