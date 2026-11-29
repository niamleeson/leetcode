const e=`Two nonempty lists red and blue hold upcoming turns, earliest first. The earlier of the two front members removes the other member and returns to their own line after a cycle of n turns. Both front members leave their current slots. Return the two waiting lists after exactly one vote. Turn numbers are distinct and span less than one cycle.

**Examples**

\`\`\`text
red = [0, 3]
blue = [1, 2]
n = 4
Output = [[3, 4], [2]]
\`\`\`

\`\`\`text
red = [2]
blue = [0, 1]
n = 3
Output = [[], [1, 3]]
\`\`\``,n=[{title:"Play one council vote",intuition:"Both front turns are resolved. Only the earlier voter will act again.",approach:"Take one member from each line, advance the survivor by one cycle and append them to their own line.",hints:["After the vote, which party still has this member?"],code:`function solve(red, blue, n) {
    const r = red[0];
    const b = blue[0];
    const nextRed = red.slice(1);
    const nextBlue = blue.slice(1);
    if (r < b) nextRed.push(r + n);
    else nextBlue.push(b + n);
    return [nextRed, nextBlue];
}`,pythonCode:`def solve(red, blue, n):
    r, b = red[0], blue[0]
    nextRed, nextBlue = red[1:], blue[1:]
    if r < b:
        nextRed.append(r + n)
    else:
        nextBlue.append(b + n)
    return [nextRed, nextBlue]`,englishPseudocode:{javascript:`FUNCTION Play one council vote
    Read the earliest turn of each party.
    Keep the unplayed remainder of both lines.
    If red acts earlier, put red’s next turn at the end of the red line.
    Otherwise put blue’s next turn at the end of the blue line.
    Return the red and blue waiting lines.`,python:`FUNCTION Play one council vote
    Read the earliest turn of each party.
    Keep the unplayed remainder of both lines.
    If red acts earlier, put red’s next turn at the end of the red line.
    Otherwise put blue’s next turn at the end of the blue line.
    Return the red and blue waiting lines.`},walkthrough:`Red waits at [0, 3] and blue at [1, 2].
Take turns 0 and 1 out, leaving [3] and [2].
Red acts first and returns at 0 + 4 = 4.
Return [[3, 4], [2]].`,pythonWalkthrough:`Red waits at [0, 3] and blue at [1, 2].
Take turns 0 and 1 out, leaving [3] and [2].
Red acts first and returns at 0 + 4 = 4.
Return [[3, 4], [2]].`,explanation:"The next vote uses the two new fronts. The full game can keep front indices or use queues to avoid copying a line after each vote.",timeComplexity:"O(N)",spaceComplexity:"O(N) including the returned lists",variables:{N:"Number of upcoming turns in both lines combined."},example:`red = [0, 3]
blue = [1, 2]
n = 4
Output = [[3, 4], [2]]`}],t=[{args:[[0,3],[1,2],4],want:[[3,4],[2]]},{args:[[2],[0,1],3],want:[[],[1,3]]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
