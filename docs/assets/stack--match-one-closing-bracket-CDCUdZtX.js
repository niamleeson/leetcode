const e=`Given an opening bracket and a closing bracket, return whether they form a valid pair. Inputs are drawn from (), [], and {} with the stated roles.

**Examples**

\`\`\`text
opening = "["
closing = ")"
Output = false
\`\`\`

\`\`\`text
opening = "{"
closing = "}"
Output = true
\`\`\``,n=[{title:"Match one closing bracket",intuition:"Each type of opening bracket expects exactly one type of closing bracket.",approach:"For a round opener, check for its round closer. For the remaining curly opener, check for its curly closer.",hints:["Which opening bracket should the next closer match in a nested expression?"],code:`function solve(opening, closing) {
    if (opening === "(") {
        return closing === ")";
    }
    if (opening === "[") {
        return closing === "]";
    }
    return closing === "}";
}`,pythonCode:`def solve(opening, closing):
    if opening == "(":
        return closing == ")"
    if opening == "[":
        return closing == "]"
    return closing == "}"`,englishPseudocode:{javascript:`FUNCTION match one closing bracket
    For a round opener, check for its round closer
    For a square opener, check for its square closer
    For the remaining curly opener, check for its curly closer`,python:`FUNCTION match one closing bracket
    For a round opener, check for its round closer
    For a square opener, check for its square closer
    For the remaining curly opener, check for its curly closer`},walkthrough:`The opener is [.
The expected closer is ], while the supplied closer is ).
Return false.`,pythonWalkthrough:`The opener is [.
The expected closer is ], while the supplied closer is ).
Return false.`,explanation:"A full scan must match each closer to the most recently unmatched opener. Each pair then encloses a properly nested region.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`opening = "["
closing = ")"
Output = false`}],o=[{args:["[",")"],want:!1},{args:["{","}"],want:!0}],r={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,r as default,e as descriptionMarkdown,n as solutions};
