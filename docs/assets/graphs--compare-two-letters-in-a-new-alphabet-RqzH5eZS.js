const e=`An ASCII alphabet string lists every allowed letter once, earliest first. Given two letters in it, return whether the first letter may appear before or equal to the second.

**Examples**

\`\`\`text
alphabet = "cab"
first = "c"
second = "a"
Output = true
\`\`\`

\`\`\`text
alphabet = "cab"
first = "b"
second = "a"
Output = false
\`\`\`

\`\`\`text
alphabet = "cab"
first = "b"
second = "b"
Output = true
\`\`\``,t=[{title:"Compare two letters in a new alphabet",intuition:"Position in the supplied alphabet, rather than the usual English alphabet, determines the comparison.",approach:"Look up both letters in the supplied order and compare their positions, accepting equality.",hints:["Read positions from the given alphabet itself."],code:`function solve(alphabet, first, second) {
    return alphabet.indexOf(first) <= alphabet.indexOf(second);
}`,pythonCode:`def solve(alphabet, first, second):
    return alphabet.index(first) <= alphabet.index(second)`,englishPseudocode:{javascript:`FUNCTION compare two letters in a new alphabet
    Find the first letter’s position in the supplied order
    Find the second letter’s position
    Return whether the first position is earlier or equal`,python:`FUNCTION compare two letters in a new alphabet
    Find the first letter’s position in the supplied order
    Find the second letter’s position
    Return whether the first position is earlier or equal`},walkthrough:`The order is cab. The letter c is at 0, and a is at 1.
Position 0 comes before 1.
Return true.`,pythonWalkthrough:`The order is cab. The letter c is at 0, and a is at 1.
Position 0 comes before 1.
Return true.`,explanation:"A full word comparison uses the same rule at its first mismatching letters.",timeComplexity:"O(A)",spaceComplexity:"O(1)",variables:{A:"Length of the alphabet."},example:`alphabet = "cab"
first = "c"
second = "a"
Output = true`}],n=[{args:["cab","c","a"],want:!0},{args:["cab","b","a"],want:!1},{args:["cab","b","b"],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
