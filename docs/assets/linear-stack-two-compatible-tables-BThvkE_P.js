const e=`Two tables use the same columns, in the same order. Each input is a list of row lists. Return all rows of first followed by all rows of second, including duplicates.

**Examples**

\`\`\`text
first = [[1], [2]]
second = [[2], [3]]
Output = [[1], [2], [2], [3]]
\`\`\`

\`\`\`text
first = []
second = [[1]]
Output = [[1]]
\`\`\``,t=[{title:"Stack two compatible tables",intuition:"Compatible schemas let every incoming row keep its original cells and order.",approach:"Copy the first table’s outer rows and append each whole row from the second.",hints:["Should two equal rows become one during concatenation?"],code:`function solve(first, second) {
    return [...first, ...second];
}`,pythonCode:`def solve(first, second):
    return [*first, *second]`,englishPseudocode:{javascript:`FUNCTION stack two compatible tables
    Take the rows from the first table in their original order
    Append the rows of the second in their original order, keeping duplicates
    Return the combined table`,python:`FUNCTION stack two compatible tables
    Take the rows from the first table in their original order
    Append the rows of the second in their original order, keeping duplicates
    Return the combined table`},walkthrough:`1. For first [[1], [2]] and second [[2], [3]], copy 1 then 2 from the first.
2. Append the second table’s 2 and 3.
3. Return [[1], [2], [2], [3]].`,pythonWalkthrough:`1. For first [[1], [2]] and second [[2], [3]], copy 1 then 2 from the first.
2. Append the second table’s 2 and 3.
3. Return [[1], [2], [2], [3]].`,explanation:"The new list implicitly numbers rows from zero in their combined order, as when concatenating DataFrames with a fresh index.",timeComplexity:"O(A + B)",spaceComplexity:"O(A + B)",variables:{A:"number of rows in the first table",B:"number of rows in the second table"},example:`first = [[1], [2]]
second = [[2], [3]]
Output = [[1], [2], [2], [3]]`}],n=[{args:[[[1],[2]],[[2],[3]]],want:[[1],[2],[2],[3]]},{args:[[],[[1]]],want:[[1]]},{args:[[],[]],want:[]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
