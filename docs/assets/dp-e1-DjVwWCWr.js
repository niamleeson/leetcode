const e=`You picked up A and C from a shelf holding A, B and C. Return one yes-or-no answer per key in shelf order.

**Examples**

\`\`\`text
shelf = ["A", "B", "C"]
picked = ["A", "C"]
Output = [true, false, true]
\`\`\`

\`\`\`text
shelf = ["B", "A"]
picked = []
Output = [false, false]
\`\`\``,n=[{title:"Remember three keys",intuition:"A fixed shelf order gives each key its own place in the answer.",approach:"Read the shelf once, testing membership for each key.",hints:["Which fact would you record beside each key?"],code:`function solve(shelf, picked) {
    return shelf.map(key => picked.includes(key));
}`,pythonCode:`def solve(shelf, picked):
    return [key in picked for key in shelf]`,englishPseudocode:{javascript:`FUNCTION mark the collected keys
    For each key on the shelf:
        Mark whether that key appears in the collection
    Return the marks in shelf order`,python:`FUNCTION mark the collected keys
    For each key on the shelf:
        Mark whether that key appears in the collection
    Return the marks in shelf order`},walkthrough:`A is present: true.
B is absent: false.
C is present: true.
Return [true, false, true].`,pythonWalkthrough:`A is present: true.
B is absent: false.
C is present: true.
Return [true, false, true].`,explanation:"The answer keeps shelf order even when the pickup order differs.",timeComplexity:"O(N × K)",spaceComplexity:"O(N)",variables:{N:"Number of keys on the shelf.",K:"Number of picked keys."},example:`shelf = ["A", "B", "C"]
picked = ["A", "C"]
Output = [true, false, true]`}],t=[{args:[["A","B","C"],["A","C"]],want:[!0,!1,!0]},{args:[["B","A"],[]],want:[!1,!1]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
