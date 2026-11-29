const e=`Return whether word a can appear before or equal to word b using the supplied alphabet order. All characters occur in order.

**Examples**

\`\`\`text
a = "ba"
b = "bc"
order = "cba"
Output = false
\`\`\`

\`\`\`text
a = "b"
b = "ba"
order = "cba"
Output = true
\`\`\`

\`\`\`text
a = "ba"
b = "b"
order = "cba"
Output = false
\`\`\``,t=[{title:"Compare two alien words",intuition:"The earliest differing letters decide alphabetical order. If no pair differs, the shorter prefix comes first.",approach:"Give each letter a position, then compare the words left to right until a decision is possible.",hints:["What happens if one word runs out before any mismatch?"],code:`function solve(a, b, order) {
    const rank = new Map([...order].map((letter, i) => [letter, i]));
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
        if (a[i] !== b[i]) return rank.get(a[i]) < rank.get(b[i]);
    }
    return a.length <= b.length;
}`,pythonCode:`def solve(a, b, order):
    rank = {letter: i for i, letter in enumerate(order)}
    for first, second in zip(a, b):
        if first != second:
            return rank[first] < rank[second]
    return len(a) <= len(b)`,englishPseudocode:{javascript:`FUNCTION compare two alien words
    Record the rank of each alphabet letter
    Compare corresponding letters from the start:
        At the first mismatch, return whether the first letter ranks earlier
    If the shared prefix matches, return whether the first word ends first or together`,python:`FUNCTION compare two alien words
    Record the rank of each alphabet letter
    Compare corresponding letters from the start:
        At the first mismatch, return whether the first letter ranks earlier
    If the shared prefix matches, return whether the first word ends first or together`},walkthrough:`a = ba, b = bc, order = cba.
The first b matches.
The next letters a and c have ranks 2 and 0, so return false.`,pythonWalkthrough:`a = ba, b = bc, order = cba.
The first b matches.
The next letters a and c have ranks 2 and 0, so return false.`,explanation:"A list is sorted exactly when every adjacent pair passes this test.",timeComplexity:"O(A + L)",spaceComplexity:"O(A)",variables:{A:"alphabet size",L:"length of the shorter word"},example:`a = "ba"
b = "bc"
order = "cba"
Output = false`}],r=[{args:["ba","bc","cba"],want:!1},{args:["b","ba","cba"],want:!0},{args:["ba","b","cba"],want:!1}],a={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,a as default,e as descriptionMarkdown,t as solutions};
