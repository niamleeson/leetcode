const t=`A row has n slots numbered from zero internally. Return the one-based position of slot i and whether that position divides n evenly. Assume 0 ≤ i < n.

**Examples**

\`\`\`text
n = 6
i = 2
Output = [3, true]
\`\`\`

\`\`\`text
n = 6
i = 3
Output = [4, false]
\`\`\``,e=[{title:"Convert a slot to its position number",intuition:"The problem asks about positions counted from one. Convert the index before using it as a divisor.",approach:"Add one to the slot number. Divide the length by this position and check whether anything is left over.",hints:["Which position number belongs to slot zero?"],code:`function solve(n, i) {
    const pos = i + 1;
    return [pos, n % pos === 0];
}`,pythonCode:`def solve(n, i):
    pos = i + 1
    return [pos, n % pos == 0]`,englishPseudocode:{javascript:`FUNCTION convert a slot to its position number
    Count the given slot starting from one
    Test whether the row length divides evenly into groups of that size
    Return the position number and the test result`,python:`FUNCTION convert a slot to its position number
    Count the given slot starting from one
    Test whether the row length divides evenly into groups of that size
    Return the position number and the test result`},explanation:"Counting positions from one makes the first position a valid divisor. Using the raw zero-based slot would test a different number and could attempt division by zero.",walkthrough:"With six slots and i=2, the position is 3. Six divides into two complete groups of three, so return [3,true].",pythonWalkthrough:"With six slots and i=2, the position is 3. Six divides into two complete groups of three, so return [3,true].",example:`n = 6
i = 2
Output = [3, true]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],n=[{args:[6,2],want:[3,!0]},{args:[6,3],want:[4,!1]},{args:[1,0],want:[1,!0]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
