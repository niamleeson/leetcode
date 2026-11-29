const e=`Two busy rooms are described by [finish time, room number]. Return the room number of the one that should come out first, breaking equal finish times by smaller room number. Room numbers are distinct.

**Examples**

\`\`\`text
a = [4, 3]
b = [4, 1]
Output = 1
\`\`\`

\`\`\`text
a = [2, 8]
b = [5, 0]
Output = 8
\`\`\``,n=[{title:"Choose which busy room comes first",intuition:"Finish time decides when a delayed meeting can start. Room number settles only a time tie.",approach:"Compare finish times first. If they match, compare the two room numbers.",hints:["Could a larger room number win when it finishes earlier?"],code:`function solve(a, b) {
    if (a[0] < b[0]) return a[1];
    if (b[0] < a[0]) return b[1];
    return Math.min(a[1], b[1]);
}`,pythonCode:`def solve(a, b):
    if a[0] < b[0]:
        return a[1]
    if b[0] < a[0]:
        return b[1]
    return min(a[1], b[1])`,englishPseudocode:{javascript:`FUNCTION Choose which busy room comes first
    If the first room finishes earlier, return its number.
    If the second room finishes earlier, return its number.
    For equal finish times, return the smaller room number.`,python:`FUNCTION Choose which busy room comes first
    If the first room finishes earlier, return its number.
    If the second room finishes earlier, return its number.
    For equal finish times, return the smaller room number.`},walkthrough:`Room 3 and room 1 both finish at 4.
Neither finishes earlier, so compare 3 with 1.
Return room 1.`,pythonWalkthrough:`Room 3 and room 1 both finish at 4.
Neither finishes earlier, so compare 3 with 1.
Return room 1.`,explanation:"A busy-room queue uses both fields. An available-room queue needs only the room number.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = [4, 3]
b = [4, 1]
Output = 1`}],o=[{args:[[4,3],[4,1]],want:1},{args:[[2,8],[5,0]],want:8}],r={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,r as default,e as descriptionMarkdown,n as solutions};
