const n=`Given two nonempty ASCII strings and a valid index in each, return a two-character string containing the next character of the first source followed by the next character of the second.

**Examples**

\`\`\`text
first = "ab"
i = 1
second = "XYZ"
j = 0
Output = "bX"
\`\`\`

\`\`\`text
first = "m"
i = 0
second = "n"
j = 0
Output = "mn"
\`\`\``,t=[{title:"Take one alternating turn",intuition:"Each source keeps its own reading position, so one turn can consume one character from each.",approach:"Read the character under the first cursor. Return the pair in turn order.",hints:["Which input contributes first on this turn?"],code:`function solve(first, i, second, j) {
    return first[i] + second[j];
}`,pythonCode:`def solve(first, i, second, j):
    return first[i] + second[j]`,englishPseudocode:{javascript:`FUNCTION take one alternating turn
    Read the character under the first cursor
    Follow it with the character under the second cursor
    Return the pair in turn order`,python:`FUNCTION take one alternating turn
    Read the character under the first cursor
    Follow it with the character under the second cursor
    Return the pair in turn order`},walkthrough:`The first cursor points at b in ab.
The second points at X in XYZ.
Read b then X and return bX.`,pythonWalkthrough:`The first cursor points at b in ab.
The second points at X in XYZ.
Read b then X and return bX.`,explanation:"A longer merge repeats turns while both sources have characters, then copies whatever remains in the longer source.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = "ab"
i = 1
second = "XYZ"
j = 0
Output = "bX"`}],e=[{args:["ab",1,"XYZ",0],want:"bX"},{args:["m",0,"n",0],want:"mn"}],r={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,r as default,n as descriptionMarkdown,t as solutions};
