const e='labels contains only A, B, C. Remove the shortest possible prefix until at most two designs remain. Return the number of letters removed.\n\n**Examples**\n\n```text\nlabels = "ABAC"\nOutput = 2\n```\n\n```text\nlabels = "AB"\nOutput = 0\n```',n=[{title:"Trim one three-design window",intuition:"Moving the left edge right can only lower counts. Stop as soon as one design has no copies.",approach:"Count the designs. While all three remain represented, discard one letter from the front and update its count.",hints:["Why must you keep removing after the first A if there is another A later?"],code:`function solve(labels) {
    const counts = [0, 0, 0];
    for (const ch of labels) counts['ABC'.indexOf(ch)]++;
    let left = 0;
    while (counts.every(count => count > 0)) {
        counts['ABC'.indexOf(labels[left])]--;
        left++;
    }
    return left;
}`,pythonCode:`def solve(labels):
    counts = [0, 0, 0]
    for ch in labels:
        counts['ABC'.index(ch)] += 1
    left = 0
    while all(count > 0 for count in counts):
        counts['ABC'.index(labels[left])] -= 1
        left += 1
    return left`,englishPseudocode:{javascript:`FUNCTION trim one three-design window
    Count the copies of each design in the initial window
    Keep the left edge at the first label
    While all three designs remain:
        Remove the leftmost copy and advance the left edge
    Return the number of labels removed`,python:`FUNCTION trim one three-design window
    Count the copies of each design in the initial window
    Keep the left edge at the first label
    While all three designs remain:
        Remove the leftmost copy and advance the left edge
    Return the number of labels removed`},walkthrough:`1. 'ABAC' starts with counts [2, 1, 1].
2. Remove the first A, leaving [1, 1, 1] and three designs.
3. Remove B, leaving [1, 0, 1] and two designs.
4. Return 2.`,pythonWalkthrough:`1. 'ABAC' starts with counts [2, 1, 1].
2. Remove the first A, leaving [1, 1, 1] and three designs.
3. Remove B, leaving [1, 0, 1] and two designs.
4. Return 2.`,explanation:"Every shorter trim was explicitly tested and still had all three designs.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of labels; the alphabet has three designs"},example:`labels = "ABAC"
Output = 2`}],t=[{args:["ABAC"],want:2},{args:["AB"],want:0},{args:[""],want:0}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
