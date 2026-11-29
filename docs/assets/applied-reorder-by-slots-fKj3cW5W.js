const t=`Given a row of integer values and a list of valid zero-based source positions, return the values at those positions in the requested order. A position may appear more than once.

**Examples**

\`\`\`text
row = [8, 5, 3]
slots = [2, 0, 2]
Output = [3, 8, 3]
\`\`\`

\`\`\`text
row = []
slots = []
Output = []
\`\`\``,e=[{title:"Build a row from a list of source positions",intuition:"Every position in the result can independently specify its source.",approach:"Start with an empty result. For each requested position: Copy the value from that source position into the result. Return the copied values in request order.",hints:["Repeat a source value if its position is requested twice."],code:`function solve(row, slots) {
    const result = [];
    for (const slot of slots) result.push(row[slot]);
    return result;
}`,pythonCode:`def solve(row, slots):
    result = []
    for slot in slots:
        result.append(row[slot])
    return result`,englishPseudocode:{javascript:`FUNCTION Build a row from a list of source positions with row, slots
    Start with an empty result.
    For each requested position:
        Copy the value from that source position into the result.
    Return the copied values in request order.`,python:`FUNCTION Build a row from a list of source positions with row, slots
    Start with an empty result.
    For each requested position:
        Copy the value from that source position into the result.
    Return the copied values in request order.`},walkthrough:`1. Slot 2 gives 3.
2. Slot 0 gives 8.
3. Slot 2 gives 3 again. Return [3, 8, 3].`,pythonWalkthrough:`1. Slot 2 gives 3.
2. Slot 0 gives 8.
3. Slot 2 gives 3 again. Return [3, 8, 3].`,explanation:"Copying rather than modifying the source keeps every lookup valid.",timeComplexity:"O(K)",spaceComplexity:"O(K) including the output",variables:{K:"number of requested positions"},example:`row = [8, 5, 3]
slots = [2, 0, 2]
Output = [3, 8, 3]`}],o=[{args:[[8,5,3],[2,0,2]],want:[3,8,3]},{args:[[],[]],want:[]},{args:[[4],[0]],want:[4]}],s={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,s as default,t as descriptionMarkdown,e as solutions};
