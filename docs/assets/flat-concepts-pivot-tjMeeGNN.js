const e=`columns is a list of distinct lowercase names. cells contains [column name, number] pairs for a single row. Each column appears at most once and is known. Return values in the supplied column order, using null for unfilled cells.

**Examples**

\`\`\`text
columns = ["red", "blue", "gold"]
cells = [["blue", 2], ["red", 0]]
Output = [0, 2, null]
\`\`\`

\`\`\`text
columns = ["a"]
cells = []
Output = [null]
\`\`\``,l=[{title:"Rebuild a wide row from labeled cells",intuition:"A named cell identifies its destination, regardless of where it appears in the input.",hints:["What should happen when an entire column is missing?"],approach:"Collect named cells into a lookup and read them in display order.",code:`function solve(columns, cells) {
    const values = new Map(cells);
    return columns.map(name => values.has(name) ? values.get(name) : null);
}`,pythonCode:`def solve(columns, cells):
    values = dict(cells)
    return [values.get(name) for name in columns]`,walkthrough:`Columns are [red, blue, gold]. The supplied cells are blue→2 and red→0.
Read red as 0, blue as 2, and gold as missing. Return [0, 2, null].`,pythonWalkthrough:`Columns are [red, blue, gold]. The supplied cells are blue→2 and red→0.
Read red as 0, blue as 2, and gold as missing. Return [0, 2, null].`,explanation:"This reverses the direction of reshaping: several records can describe a single wide row.",timeComplexity:"O(C + K)",spaceComplexity:"O(C + K)",variables:{C:"number of output columns",K:"number of supplied cells"},englishPseudocode:{javascript:`FUNCTION rebuild a wide row from labeled cells
    Index the supplied cells by column name
    Walk the requested column order
        Take the saved value, or leave a missing cell empty
    Return the completed row`,python:`FUNCTION rebuild a wide row from labeled cells
    Index the supplied cells by column name
    Walk the requested column order
        Take the saved value, or leave a missing cell empty
    Return the completed row`},example:`columns = ["red", "blue", "gold"]
cells = [["blue", 2], ["red", 0]]
Output = [0, 2, null]`}],n=[{args:[["red","blue","gold"],[["blue",2],["red",0]]],want:[0,2,null]},{args:[["a"],[]],want:[null]},{args:[[],[]],want:[]}],s={descriptionMarkdown:e,solutions:l,cases:n};export{n as cases,s as default,e as descriptionMarkdown,l as solutions};
