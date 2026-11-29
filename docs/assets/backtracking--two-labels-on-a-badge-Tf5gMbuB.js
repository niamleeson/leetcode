const e='A badge must display two distinct labels from the supplied list of unique one-character ASCII labels. The display order matters. Return every two-label string, choosing each position in input order.\n\n**Examples**\n\n```text\nlabels = ["A", "B", "C"]\nOutput = ["AB", "AC", "BA", "BC", "CA", "CB"]\n```\n\n```text\nlabels = ["Q"]\nOutput = []\n```',n=[{title:"Two labels on a badge",intuition:"Leaving labels available in either order allows both AB and BA. Only repeating the same label is forbidden.",approach:"Fix the first label and try every different label in the second place. Repeat for each possible first label.",hints:["Would choosing only labels to the right ever produce BA?"],code:`function solve(labels) {
    const badges = [];
    for (const first of labels) {
        for (const second of labels) {
            if (first !== second) {
                badges.push(first + second);
            }
        }
    }
    return badges;
}`,pythonCode:`def solve(labels):
    badges = []
    for first in labels:
        for second in labels:
            if first != second:
                badges.append(first + second)
    return badges`,englishPseudocode:{javascript:`FUNCTION two labels on a badge
    Begin with no badges
    For each possible first label:
        Try every label in the second position
            If the two differ, record the two-character badge
    Return all badges`,python:`FUNCTION two labels on a badge
    Begin with no badges
    For each possible first label:
        Try every label in the second position
            If the two differ, record the two-character badge
    Return all badges`},walkthrough:`For [A, B, C], first choose A: skip A, record AB and AC.
Choose B: record BA, skip B, record BC.
Choose C: record CA and CB, skip C.
Return ["AB", "AC", "BA", "BC", "CA", "CB"].`,pythonWalkthrough:`For [A, B, C], first choose A: skip A, record AB and AC.
Choose B: record BA, skip B, record BC.
Choose C: record CA and CB, skip C.
Return ["AB", "AC", "BA", "BC", "CA", "CB"].`,explanation:"Each badge has a unique first and second label. Trying every legal second label once per first label covers them all.",timeComplexity:"O(N² + 1)",spaceComplexity:"O(N² + 1)",variables:{N:"Number of distinct labels. Space includes the output."},example:`labels = ["A", "B", "C"]
Output = ["AB", "AC", "BA", "BC", "CA", "CB"]`}],o=[{args:[["A","B","C"]],want:["AB","AC","BA","BC","CA","CB"]},{args:[["Q"]],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,s as default,e as descriptionMarkdown,n as solutions};
