const e=`Label a table for “ab” and “ac” with all prefixes, including the empty ones. Return the two prefixes represented by row two and column one.

row and col are valid prefix lengths for their respective strings.

**Examples**

\`\`\`text
a = "ab"
b = "ac"
row = 2
col = 1
Output = ["ab", "a"]
\`\`\`

\`\`\`text
a = "ab"
b = "ac"
row = 0
col = 2
Output = ["", "ac"]
\`\`\``,t=[{title:"Locate two prefixes",intuition:"The row counts letters taken from the first word and the column counts letters from the second. Row or column zero denotes an empty prefix.",approach:"Use the row and column as prefix lengths and return those starting portions of the two inputs.",hints:["A prefix length of zero should name the empty string."],code:`function solve(a, b, row, col) {
    return [a.slice(0, row), b.slice(0, col)];
}`,pythonCode:`def solve(a, b, row, col):
    return [a[:row], b[:col]]`,englishPseudocode:{javascript:`FUNCTION identify the two prefixes for a table cell
    Take the first word up to the given prefix length
    Do the same for the second word using the column
    Return the two prefixes in word order`,python:`FUNCTION identify the two prefixes for a table cell
    Take the first word up to the given prefix length
    Do the same for the second word using the column
    Return the two prefixes in word order`},walkthrough:`1. Row 2 includes the first two letters of ab, giving ab.
2. Column 1 includes the first letter of ac, giving a.
3. Return [ab,a].`,pythonWalkthrough:`1. Row 2 includes the first two letters of ab, giving ab.
2. Column 1 includes the first letter of ac, giving a.
3. Return [ab,a].`,explanation:"An index for a letter and a length for a prefix have different meanings. A prefix of length one contains the letter at position zero.",timeComplexity:"O(I + J)",spaceComplexity:"O(I + J)",variables:{I:"Requested first prefix length.",J:"Requested second prefix length."},example:`a = "ab"
b = "ac"
row = 2
col = 1
Output = ["ab", "a"]`}],n=[{args:["ab","ac",2,1],want:["ab","a"]},{args:["ab","ac",0,2],want:["","ac"]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
