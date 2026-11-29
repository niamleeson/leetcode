const e=`An immutable list of integer records has a cursor between zero and its length, inclusive. Return [next value, updated cursor]. At the end, return [null, same cursor]. This models one iterator call.

**Examples**

\`\`\`text
records = [7, 2]
cursor = 0
Output = [7, 1]
\`\`\`

\`\`\`text
records = [7, 2]
cursor = 2
Output = [null, 2]
\`\`\``,r=[{title:"Read the next record and advance",intuition:"The cursor is the position of the first unconsumed record.",approach:"If the cursor is at the end, report no value and leave it there. Otherwise return the current record and move the cursor forward one position.",hints:["Reading the final value advances to the end, where subsequent calls stay."],code:`function solve(records, cursor) {
    if (cursor === records.length) return [null, cursor];
    return [records[cursor], cursor + 1];
}`,pythonCode:`def solve(records, cursor):
    if cursor == len(records):
        return [None, cursor]
    return [records[cursor], cursor + 1]`,englishPseudocode:{javascript:`FUNCTION Read the next record and advance with records, cursor
    If the cursor is at the end, report no value and leave it there.
    Otherwise return the current record and move the cursor forward one position.`,python:`FUNCTION Read the next record and advance with records, cursor
    If the cursor is at the end, report no value and leave it there.
    Otherwise return the current record and move the cursor forward one position.`},walkthrough:`1. The cursor starts at 0, before the end at 2.
2. The value there is 7. Consume it and move to position 1. Return [7, 1].`,pythonWalkthrough:`1. The cursor starts at 0, before the end at 2.
2. The value there is 7. Consume it and move to position 1. Return [7, 1].`,explanation:"The cursor contains all the state needed to resume reading.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`records = [7, 2]
cursor = 0
Output = [7, 1]`}],t=[{args:[[7,2],0],want:[7,1]},{args:[[7,2],2],want:[null,2]},{args:[[],0],want:[null,0]}],n={descriptionMarkdown:e,solutions:r,cases:t};export{t as cases,n as default,e as descriptionMarkdown,r as solutions};
