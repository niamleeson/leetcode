const t=`Use your full table for a four-stair climb, starting on the ground. Forbid landing on stair two. Exactly one route remains.

**Examples**

\`\`\`text
stairs = 4
blocked = 2
Output = 1
\`\`\`

\`\`\`text
stairs = 3
blocked = 3
Output = 0
\`\`\`

\`\`\`text
stairs = 3
blocked = 1
Output = 1
\`\`\``,n=[{title:"Close one landing",intuition:"One closed stair contributes zero to later route counts. A double step may still cross it. The starting ground is open.",approach:"Fill the table in order while leaving the closed stair at zero.",hints:["How many valid routes end on the forbidden stair?"],code:`function solve(stairs, blocked) {
    const ways = Array(stairs + 1).fill(0);
    ways[0] = 1;
    for (let step = 1; step <= stairs; step++) {
        if (step === blocked) {
            continue;
        }
        ways[step] = ways[step - 1];
        if (step >= 2) {
            ways[step] += ways[step - 2];
        }
    }
    return ways[stairs];
}`,pythonCode:`def solve(stairs, blocked):
    ways = [0] * (stairs + 1)
    ways[0] = 1
    for step in range(1, stairs + 1):
        if step == blocked:
            continue
        ways[step] = ways[step - 1]
        if step >= 2:
            ways[step] += ways[step - 2]
    return ways[stairs]`,englishPseudocode:{javascript:`FUNCTION close one landing
    Count one way to stand on the ground
    Visit each higher landing in order
        If closed, leave its count at zero
        Otherwise count routes arriving from one stair below
        Add arrivals from two below when that landing exists
    Return the top landing’s count`,python:`FUNCTION close one landing
    Count one way to stand on the ground
    Visit each higher landing in order
        If closed, leave its count at zero
        Otherwise count routes arriving from one stair below
        Add arrivals from two below when that landing exists
    Return the top landing’s count`},walkthrough:`Start with ground count 1.
Stair 1 gets 1. Closed stair 2 stays at 0.
Stair 3 gets 0 from stair 2 and 1 from stair 1.
Stair 4 gets 1 from stair 3 and 0 from stair 2. Return 1.`,pythonWalkthrough:`Start with ground count 1.
Stair 1 gets 1. Closed stair 2 stays at 0.
Stair 3 gets 0 from stair 2 and 1 from stair 1.
Stair 4 gets 1 from stair 3 and 0 from stair 2. Return 1.`,explanation:"A double jump can cross a closed stair without landing there, which is why later counts can still be positive.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of stairs."},example:`stairs = 4
blocked = 2
Output = 1`}],s=[{args:[4,2],want:1},{args:[3,3],want:0},{args:[3,1],want:1}],e={descriptionMarkdown:t,solutions:n,cases:s};export{s as cases,e as default,t as descriptionMarkdown,n as solutions};
