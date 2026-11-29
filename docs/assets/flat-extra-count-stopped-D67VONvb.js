const t='Carts on a straight track are marked L (left), R (right), or S (stationary). Moving carts have equal speed. Carts that hit another cart stop permanently and stay as obstacles. Return how many initially moving carts will stop.\n\n**Examples**\n\n```text\nroad = "LRSLLR"\nOutput = 3\n```\n\n```text\nroad = "LLRR"\nOutput = 0\n```\n\n```text\nroad = "RL"\nOutput = 2\n```',n=[{title:"Count the moving carts that eventually stop",intuition:"Only leading left-moving carts and trailing right-moving carts can escape.",hints:["After trimming those two runs, count moving carts in the remaining interval."],approach:"Trim from both ends, then scan the middle and count its L and R signs.",explanation:"Outside the trimmed runs, every L has a stationary or right-moving cart somewhere to its left, and every R has a stationary or left-moving cart somewhere to its right. Any intervening collision leaves an obstacle. Every such moving cart stops once.",code:`function solve(road) {
    let left = 0;
    let end = road.length;
    while (left < end && road[left] === "L") left++;
    while (left < end && road[end - 1] === "R") end--;
    let stopped = 0;
    for (let i = left; i < end; i++) {
        if (road[i] !== "S") stopped++;
    }
    return stopped;
}`,pythonCode:`def solve(road):
    left = 0
    end = len(road)
    while left < end and road[left] == "L":
        left += 1
    while left < end and road[end - 1] == "R":
        end -= 1
    stopped = 0
    for i in range(left, end):
        if road[i] != "S":
            stopped += 1
    return stopped`,englishPseudocode:{javascript:`FUNCTION count the moving carts that eventually stop
    Skip the leading left-moving carts.
    Skip the trailing right-moving carts.
    Start a stopped-cart count at zero.
    For each cart between the boundaries:
        If it started out moving, count it.
    Return the count.`,python:`FUNCTION count the moving carts that eventually stop
    Skip the leading left-moving carts.
    Skip the trailing right-moving carts.
    Start a stopped-cart count at zero.
    For each cart between the boundaries:
        If it started out moving, count it.
    Return the count.`},walkthrough:"On LRSLLR, the first L and last R escape. Scan R, S, L, L. Count the R (1), leave the count at 1 for S, then count each L (2 and 3). Return 3.",pythonWalkthrough:"On LRSLLR, the first L and last R escape. Scan R, S, L, L. Count the R (1), leave the count at 1 for S, then count each L (2 and 3). Return 3.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of carts"},example:`road = "LRSLLR"
Output = 3`}],e=[{args:["LRSLLR"],want:3},{args:["LLRR"],want:0},{args:["RL"],want:2}],a={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
