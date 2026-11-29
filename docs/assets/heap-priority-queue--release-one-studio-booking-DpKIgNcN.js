const e=`Each studio has a list of available recording slots in ascending time order and a cursor to its earliest unused slot. Some studios are closed for the day. Choose the earliest unused slot among open studios, preferring the smaller studio index on ties. Return [studio index,updated cursors], or [−1,original cursors] if no slot qualifies.

**Examples**

\`\`\`text
slots = [[1, 8], [2, 5], [2]]
cursors = [0, 0, 0]
open = [false, true, true]
Output = [1, [0, 1, 0]]
\`\`\`

\`\`\`text
slots = [[1], []]
cursors = [1, 0]
open = [true, true]
Output = [-1, [1, 0]]
\`\`\``,n=[{title:"Release one studio booking",intuition:"Each open studio can contribute only its first unused slot. Closed studios and exhausted sources have no eligible entry.",approach:"Filter the current sources, compare their exposed times, and advance only the chosen studio.",hints:["Should a closed studio’s cursor move just because it exposes the earliest clock time?"],code:`function solve(slots, cursors, open) {
    let winner = -1;
    for (let i = 0; i < slots.length; i++) {
        if (!open[i] || cursors[i] === slots[i].length) continue;
        if (winner === -1 || slots[i][cursors[i]] < slots[winner][cursors[winner]]) winner = i;
    }
    if (winner !== -1) cursors[winner]++;
    return [winner, cursors];
}`,pythonCode:`def solve(slots, cursors, open):
    winner = -1
    for i, schedule in enumerate(slots):
        if not open[i] or cursors[i] == len(schedule):
            continue
        if winner == -1 or schedule[cursors[i]] < slots[winner][cursors[winner]]:
            winner = i
    if winner != -1:
        cursors[winner] += 1
    return [winner, cursors]`,englishPseudocode:{javascript:`FUNCTION release one studio booking
    Start without a winner
    Inspect studios in increasing index order:
        Ignore closed studios and those with no unused slots
        Replace the winner when the exposed time is strictly earlier
    Advance the winner’s cursor if there is one
    Return the winner and cursors`,python:`FUNCTION release one studio booking
    Start without a winner
    Inspect studios in increasing index order:
        Ignore closed studios and those with no unused slots
        Replace the winner when the exposed time is strictly earlier
    Advance the winner’s cursor if there is one
    Return the winner and cursors`},walkthrough:`1. Slots [[1,8],[2,5],[2]], all cursors at zero. Studio 0 is closed, so its 1 is ineligible.
2. Studios 1 and 2 both offer 2. Keep studio 1 on the tie.
3. Advance just its cursor. Return [1,[0,1,0]].`,pythonWalkthrough:`1. Slots [[1,8],[2,5],[2]], all cursors at zero. Studio 0 is closed, so its 1 is ineligible.
2. Studios 1 and 2 both offer 2. Keep studio 1 on the tie.
3. Advance just its cursor. Return [1,[0,1,0]].`,explanation:"This combines choosing eligible sources, ordering exposed items and preserving every unchosen source for the next selection.",timeComplexity:"O(K)",spaceComplexity:"O(1) auxiliary",variables:{K:"number of studios"},example:`slots = [[1, 8], [2, 5], [2]]
cursors = [0, 0, 0]
open = [false, true, true]
Output = [1, [0, 1, 0]]`}],s=[{args:[[[1,8],[2,5],[2]],[0,0,0],[!1,!0,!0]],want:[1,[0,1,0]]},{args:[[[1],[]],[1,0],[!0,!0]],want:[-1,[1,0]]}],o={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,o as default,e as descriptionMarkdown,n as solutions};
