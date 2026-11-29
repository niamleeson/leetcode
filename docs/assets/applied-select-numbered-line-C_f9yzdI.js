const e=`Model a numbered-line text filter. An array stores lines without their line endings. Return the requested line as a one-element array, or an empty array if it does not exist. Line numbers start at one.

**Examples**

\`\`\`text
lines = ["red", "blue"]
number = 2
Output = ["blue"]
\`\`\`

\`\`\`text
lines = ["red"]
number = 2
Output = []
\`\`\``,n=[{title:"Read a numbered line",intuition:"Line labels start at one, while positions in the input start at zero.",approach:"If the requested line is past the end, return no lines. Otherwise return the single line at that number.",hints:["An empty line still counts as a line."],code:`function solve(lines, number) {
    if (number > lines.length) return [];
    return [lines[number - 1]];
}`,pythonCode:`def solve(lines, number):
    if number > len(lines):
        return []
    return [lines[number - 1]]`,englishPseudocode:{javascript:`FUNCTION Read a numbered line with lines, number
    If the requested line is past the end, return no lines.
    Otherwise return the single line at that number.`,python:`FUNCTION Read a numbered line with lines, number
    If the requested line is past the end, return no lines.
    Otherwise return the single line at that number.`},walkthrough:`1. There are two lines, so line 2 exists.
2. Line 1 is "red" and line 2 is "blue". Return ["blue"].`,pythonWalkthrough:`1. There are two lines, so line 2 exists.
2. Line 1 is "red" and line 2 is "blue". Return ["blue"].`,explanation:"This models a command such as `sed -n 2p`. Line numbers in this exercise are positive integers.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lines = ["red", "blue"]
number = 2
Output = ["blue"]`}],t=[{args:[["red","blue"],2],want:["blue"]},{args:[["red"],2],want:[]},{args:[[""],1],want:[""]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
