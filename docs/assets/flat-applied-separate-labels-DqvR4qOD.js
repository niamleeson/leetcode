const e=`You have a copies of A and b copies of B. Use any subset to make a strip with no three consecutive equal labels. Return the greatest possible length. Both counts are nonnegative.

**Examples**

\`\`\`text
a = 5
b = 1
Output = 5
\`\`\`

\`\`\`text
a = 0
b = 0
Output = 0
\`\`\``,t=[{title:"Make the longest two-label strip without triples",intuition:"A rare label is most valuable as a separator for the more plentiful label.",approach:"Remember the last label and the length of its current run. While labels remain: Prefer the more plentiful label. Switch to the other label if the preferred one would finish a triple. Stop if the only legal label is exhausted. Place the chosen label and update its count and run. Return the length placed.",hints:["A rare label is most valuable as a separator for the more plentiful label."],code:`function solve(a, b) {
    const left = [a, b];
    let last = -1, run = 0, length = 0;
    while (left[0] + left[1] > 0) {
        let next = left[0] >= left[1] ? 0 : 1;
        if (next === last && run === 2) next = 1 - next;
        if (left[next] === 0) break;
        run = next === last ? run + 1 : 1;
        last = next;
        left[next]--;
        length++;
    }
    return length;
}`,pythonCode:`def solve(a, b):
    left = [a, b]
    last, run, length = -1, 0, 0
    while sum(left):
        nxt = 0 if left[0] >= left[1] else 1
        if nxt == last and run == 2:
            nxt = 1 - nxt
        if left[nxt] == 0:
            break
        run = run + 1 if nxt == last else 1
        last = nxt
        left[nxt] -= 1
        length += 1
    return length`,englishPseudocode:{javascript:`FUNCTION Make the longest two-label strip without triples
    Remember the last label and the length of its current run.
    While labels remain:
        Prefer the more plentiful label.
        Switch to the other label if the preferred one would finish a triple.
        Stop if the only legal label is exhausted.
        Place the chosen label and update its count and run.
    Return the length placed.`,python:`FUNCTION Make the longest two-label strip without triples
    Remember the last label and the length of its current run.
    While labels remain:
        Prefer the more plentiful label.
        Switch to the other label if the preferred one would finish a triple.
        Stop if the only legal label is exhausted.
        Place the chosen label and update its count and run.
    Return the length placed.`},walkthrough:`1. With five A and one B, place A,A. Another A is forbidden.
2. Place B, then A,A. The last A would create a triple and no B remains.
3. The longest length is 5.`,pythonWalkthrough:`1. With five A and one B, place A,A. Another A is forbidden.
2. Place B, then A,A. The last A would create a triple and no B remains.
3. The longest length is 5.`,explanation:"If A is the majority and B has b copies, B can separate at most b+1 runs of two A labels. Taking the larger remaining count when legal consumes A before separators run out. When imbalance is smaller, all labels fit. The argument is symmetric for B.",timeComplexity:"O(A + B)",spaceComplexity:"O(1)",variables:{A:"available copies of the first label",B:"available copies of the second label"},example:`a = 5
b = 1
Output = 5`}],n=[{args:[5,1],want:5},{args:[0,0],want:0},{args:[0,0],want:0},{args:[0,1],want:1}],l={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,l as default,e as descriptionMarkdown,t as solutions};
