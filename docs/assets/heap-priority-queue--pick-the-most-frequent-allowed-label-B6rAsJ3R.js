const e=`labels are distinct and counts positive. Choose a label different from previous with greatest remaining count, breaking ties by input order. Return null if no label is allowed.

**Examples**

\`\`\`text
labels = ["A", "B", "C"]
counts = [5, 2, 1]
previous = "A"
Output = "B"
\`\`\`

\`\`\`text
labels = ["A"]
counts = [2]
previous = "A"
Output = null
\`\`\``,n=[{title:"Pick the most frequent allowed label",intuition:"A large remaining count creates future pressure, but the immediate adjacency rule still applies.",approach:"Choose the most frequent eligible label, breaking ties consistently.",hints:["Exclude the blocked label before comparing counts."],code:`function solve(labels, counts, previous) {
    let best = -1;
    for (let i = 0; i < labels.length; i++) {
        if (labels[i] === previous) {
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
}`,pythonCode:`def solve(labels, counts, previous):
    best = -1
    for i in range(len(labels)):
        if labels[i] == previous:
            continue
        if best == -1 or counts[i] > counts[best]:
            best = i
    if best == -1:
        return None
    return labels[best]`,englishPseudocode:{javascript:`FUNCTION pick a legal frequent label
    Inspect labels in their given order
    Skip the label used in the previous slot
    Among the others keep the first largest remaining count
    Return that label, or an empty choice if none fit`,python:`FUNCTION pick a legal frequent label
    Inspect labels in their given order
    Skip the label used in the previous slot
    Among the others keep the first largest remaining count
    Return that label, or an empty choice if none fit`},walkthrough:`1. Labels A, B, C have counts 5, 2, 1 and previous is A.
2. Ignore A even though it has the largest count.
3. B has more remaining copies than C. Return B.`,pythonWalkthrough:`1. Labels A, B, C have counts 5, 2, 1 and previous is A.
2. Ignore A even though it has the largest count.
3. B has more remaining copies than C. Return B.`,explanation:"A heap version temporarily holds out the previous label and reinserts it after choosing a different one.",timeComplexity:"O(D)",spaceComplexity:"O(1)",variables:{D:"Number of different labels."},example:`labels = ["A", "B", "C"]
counts = [5, 2, 1]
previous = "A"
Output = "B"`}],t=[{args:[["A","B","C"],[5,2,1],"A"],want:"B"},{args:[["A"],[2],"A"],want:null}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
