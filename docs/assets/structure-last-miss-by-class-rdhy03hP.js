const e=`You are given a positive coin value step and one first reachable amount per remainder modulo step. In each class every later amount is reachable by adding step. Return the largest nonnegative missed amount, or -1 if every nonnegative amount is reachable.

**Examples**

\`\`\`text
step = 3
starts = [0, 10, 5]
Output = 7
\`\`\`

\`\`\`text
step = 2
starts = [0, 1]
Output = -1
\`\`\``,t=[{title:"Step back from each first reachable coin total",intuition:"The immediate predecessor of each starting total is the last missed amount in that class.",hints:["How far apart are consecutive totals in one remainder class?"],approach:"Step down once from each supplied start and keep the largest nonnegative result.",explanation:"Any preceding miss in a class is smaller, and none above its first reachable total can be missed.",code:`function solve(step, starts) {
    let last = -1;
    for (const first of starts) last = Math.max(last, first - step);
    return last;
}`,pythonCode:`def solve(step, starts):
    last = -1
    for first in starts:
        last = max(last, first - step)
    return last`,englishPseudocode:{javascript:`FUNCTION step back from each first reachable coin total
    Begin with no nonnegative miss.
    For each remainder class:
        Step back once from its first reachable total.
        Keep the largest missed value seen.
    Return that value.`,python:`FUNCTION step back from each first reachable coin total
    Begin with no nonnegative miss.
    For each remainder class:
        Step back once from its first reachable total.
        Keep the largest missed value seen.
    Return that value.`},walkthrough:`For step 3 and starts [0,10,5], step back to −3, 7, and 2.
The largest nonnegative value is 7. Return 7.`,pythonWalkthrough:`For step 3 and starts [0,10,5], step back to −3, 7, and 2.
The largest nonnegative value is 7. Return 7.`,timeComplexity:"O(R)",spaceComplexity:"O(1)",variables:{R:"Number of remainder classes."},example:`step = 3
starts = [0, 10, 5]
Output = 7`}],a=[{args:[3,[0,10,5]],want:7},{args:[2,[0,1]],want:-1},{args:[4,[0,9,6,3]],want:5}],s={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,s as default,e as descriptionMarkdown,t as solutions};
