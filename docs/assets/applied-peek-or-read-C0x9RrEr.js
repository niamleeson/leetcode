const e=`Start at the first element of an integer list. A peek request returns the next value without consuming it. A next request returns and consumes it. Either returns null at the end. Return the values produced in request order.

**Examples**

\`\`\`text
records = [4, 9]
requests = ["peek", "next", "next", "peek"]
Output = [4, 4, 9, null]
\`\`\`

\`\`\`text
records = []
requests = ["next"]
Output = [null]
\`\`\``,t=[{title:"Replay peek and next requests",intuition:"Peek shares the same read operation as next. Only next moves the cursor.",approach:"Begin at the first record with no reported values. For each request: If the cursor is at the end, report a missing value. Otherwise report the current record and advance only for a next request. Return the reported values.",hints:["The value to report depends on the cursor before it moves."],code:`function solve(records, requests) {
    let cursor = 0;
    const values = [];
    for (const request of requests) {
        if (cursor === records.length) {
            values.push(null);
        } else {
            values.push(records[cursor]);
            if (request === "next") cursor++;
        }
    }
    return values;
}`,pythonCode:`def solve(records, requests):
    cursor = 0
    values = []
    for request in requests:
        if cursor == len(records):
            values.append(None)
        else:
            values.append(records[cursor])
            if request == "next":
                cursor += 1
    return values`,englishPseudocode:{javascript:`FUNCTION Replay peek and next requests with records, requests
    Begin at the first record with no reported values.
    For each request:
        If the cursor is at the end, report a missing value.
        Otherwise report the current record and advance only for a next request.
    Return the reported values.`,python:`FUNCTION Replay peek and next requests with records, requests
    Begin at the first record with no reported values.
    For each request:
        If the cursor is at the end, report a missing value.
        Otherwise report the current record and advance only for a next request.
    Return the reported values.`},walkthrough:`1. Peek reads 4 and stays at the first record.
2. Next reads 4 and advances.
3. Next reads 9 and reaches the end.
4. Peek at the end gives null. Return [4, 4, 9, null].`,pythonWalkthrough:`1. Peek reads 4 and stays at the first record.
2. Next reads 4 and advances.
3. Next reads 9 and reaches the end.
4. Peek at the end gives null. Return [4, 4, 9, null].`,explanation:"Every request makes exactly one output entry. Repeated peeks see the same record until next consumes it.",timeComplexity:"O(N)",spaceComplexity:"O(N) including the output",variables:{N:"number of requests"},example:`records = [4, 9]
requests = ["peek", "next", "next", "peek"]
Output = [4, 4, 9, null]`}],r=[{args:[[4,9],["peek","next","next","peek"]],want:[4,4,9,null]},{args:[[],["next"]],want:[null]},{args:[[1],[]],want:[]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
