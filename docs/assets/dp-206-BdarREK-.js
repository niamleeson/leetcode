const n=`From position zero you may advance 1, 3, or 4 positions. Some positions are broken. Return the number of move sequences that land exactly on the target without landing on a broken position.

target is a nonnegative position. broken lists unusable positions. A broken starting point permits zero routes.

**Examples**

\`\`\`text
target = 5
broken = [2]
Output = 4
\`\`\`

\`\`\`text
target = 0
broken = []
Output = 1
\`\`\`

\`\`\`text
target = 3
broken = [3]
Output = 0
\`\`\``,t=[{title:"Broken keypad",intuition:"Look at the final jump of a successful sequence. Its previous position is fixed by the jump length, and a broken landing contributes zero successful sequences.",approach:"Count legal arrivals from each of the permitted predecessor positions.",hints:["Name the possible starting position for each kind of final jump."],code:`function solve(target, broken) {
    const blocked = new Set(broken);
    const ways = Array(target + 1).fill(0);
    ways[0] = blocked.has(0) ? 0 : 1;
    for (let pos = 1; pos <= target; pos++) {
        if (blocked.has(pos)) continue;
        for (const jump of [1, 3, 4]) {
            if (jump <= pos) ways[pos] += ways[pos - jump];
        }
    }
    return ways[target];
}`,pythonCode:`def solve(target, broken):
    blocked = set(broken)
    ways = [0] * (target + 1)
    ways[0] = 0 if 0 in blocked else 1
    for pos in range(1, target + 1):
        if pos in blocked:
            continue
        for jump in (1, 3, 4):
            if jump <= pos:
                ways[pos] += ways[pos - jump]
    return ways[target]`,englishPseudocode:{javascript:`FUNCTION broken keypad
    Count one empty route at a usable start and zero at a blocked start
    For each position up to the target:
        Leave its count at zero when it is broken
        Otherwise add the known counts for the positions one, three, or four places behind it, when present
    Return the target count`,python:`FUNCTION broken keypad
    Count one empty route at a usable start and zero at a blocked start
    For each position up to the target:
        Leave its count at zero when it is broken
        Otherwise add the known counts for the positions one, three, or four places behind it, when present
    Return the target count`},walkthrough:`Target 5, broken position 2.
Position 0 starts at 1 route.
Position 1 reads 0 for 1 route.
Position 2 is blocked → 0.
Position 3 reads positions 2 and 0 → 0+1=1.
Position 4 reads 3,1,0 → 1+1+1=3.
Position 5 reads 4,2,1 → 3+0+1=4.
Return 4.`,pythonWalkthrough:`Target 5, broken position 2.
Position 0 starts at 1 route.
Position 1 reads 0 for 1 route.
Position 2 is blocked → 0.
Position 3 reads positions 2 and 0 → 0+1=1.
Position 4 reads 3,1,0 → 1+1+1=3.
Position 5 reads 4,2,1 → 3+0+1=4.
Return 4.`,explanation:"A blocked landing contributes zero routes, while the starting position supplies one empty prefix.",timeComplexity:"O(N + B)",spaceComplexity:"O(N + B)",variables:{N:"target position",B:"number of broken positions supplied"},example:`target = 5
broken = [2]
Output = 4`}],e=[{args:[5,[2]],want:4},{args:[0,[]],want:1},{args:[3,[3]],want:0}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
