const e=`Given distinct task labels, their remaining counts and earliest legal start times, return the label with greatest positive remaining count eligible at now. Prefer earlier input order on ties; return null for idle.

**Examples**

\`\`\`text
labels = ["A", "B"]
counts = [4, 2]
ready = [5, 2]
now = 3
Output = "B"
\`\`\`

\`\`\`text
labels = ["A"]
counts = [1]
ready = [2]
now = 1
Output = null
\`\`\`

\`\`\`text
labels = ["A", "B"]
counts = [0, 1]
ready = [0, 0]
now = 0
Output = "B"
\`\`\``,n=[{title:"Choose work while a task cools down",intuition:"Finishing high-frequency labels early leaves more future slots to separate their remaining copies.",approach:"Filter by release time and remaining work, then maximize the remaining count.",hints:["First determine legality, then rank only legal tasks."],code:`function solve(labels, counts, ready, now) {
    let best = -1;
    for (let i = 0; i < labels.length; i++) {
        if (counts[i] === 0 || ready[i] > now) {
            continue;
        }
        if (best === -1 || counts[i] > counts[best]) {
            best = i;
        }
    }
    if (best === -1) {
        return null;
    }
    return labels[best];
}`,pythonCode:`def solve(labels, counts, ready, now):
    best = -1
    for i in range(len(labels)):
        if counts[i] == 0 or ready[i] > now:
            continue
        if best == -1 or counts[i] > counts[best]:
            best = i
    if best == -1:
        return None
    return labels[best]`,englishPseudocode:{javascript:`FUNCTION select a task for the current slot
    Consider only unfinished tasks whose cooldown has ended
    Keep the eligible task with the greatest remaining count
    Return its label, or mark the slot idle when nothing qualifies`,python:`FUNCTION select a task for the current slot
    Consider only unfinished tasks whose cooldown has ended
    Keep the eligible task with the greatest remaining count
    Return its label, or mark the slot idle when nothing qualifies`},walkthrough:`1. A and B have counts 4 and 2, with release times 5 and 2. The time is 3.
2. A has more copies but is still cooling down. B is eligible.
3. Return B.`,pythonWalkthrough:`1. A and B have counts 4 and 2, with release times 5 and 2. The time is 3.
2. A has more copies but is still cooling down. B is eligible.
3. Return B.`,explanation:"After executing the chosen label, reduce its count and record its next legal start; release it back into the eligible heap at that time.",timeComplexity:"O(D)",spaceComplexity:"O(1)",variables:{D:"Number of different labels."},example:`labels = ["A", "B"]
counts = [4, 2]
ready = [5, 2]
now = 3
Output = "B"`}],t=[{args:[["A","B"],[4,2],[5,2],3],want:"B"},{args:[["A"],[1],[2],1],want:null},{args:[["A","B"],[0,1],[0,0],0],want:"B"}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
