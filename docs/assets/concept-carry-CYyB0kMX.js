const e=`A numeric column contains null gaps. Replace each gap by the last observed reading. Use initial until the first reading arrives. Return a new column.

**Examples**

\`\`\`text
values = [null, 0, null, 3]
initial = 8
Output = [8, 0, 0, 3]
\`\`\`

\`\`\`text
values = []
initial = 5
Output = []
\`\`\``,n=[{title:"Fill gaps from the last reading",intuition:"After each row the most recent real observation is enough to fill the next gap.",approach:"Keep a last-reading variable. Update it only when the arriving value is present.",hints:["Should a missing row erase the remembered reading?"],code:`function solve(values, initial) {
    let last = initial;
    return values.map(value => {
        if (value !== null) last = value;
        return last;
    });
}`,pythonCode:`def solve(values, initial):
    last = initial
    filled = []
    for value in values:
        if value is not None:
            last = value
        filled.append(last)
    return filled`,englishPseudocode:{javascript:`FUNCTION fill gaps from the last reading
    Remember the initial reading
    For each row:
        If a reading is present, remember it
        Write the remembered reading into the result
    Return the filled column`,python:`FUNCTION fill gaps from the last reading
    Remember the initial reading
    For each row:
        If a reading is present, remember it
        Write the remembered reading into the result
    Return the filled column`},walkthrough:`For [null, 0, null, 3] start with 8.
The first gap uses 8. The next row updates the remembered reading to 0.
The second gap uses 0. The last row updates it to 3. Return [8, 0, 0, 3].`,pythonWalkthrough:`For [null, 0, null, 3] start with 8.
The first gap uses 8. The next row updates the remembered reading to 0.
The second gap uses 0. The last row updates it to 3. Return [8, 0, 0, 3].`,explanation:"A run of gaps repeats the last observation even when that observation was zero.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of rows, including the filled output"},example:`values = [null, 0, null, 3]
initial = 8
Output = [8, 0, 0, 3]`}],t=[{args:[[null,0,null,3],8],want:[8,0,0,3]},{args:[[],5],want:[]},{args:[[null,null],1],want:[1,1]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
