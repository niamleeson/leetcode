const t=`Given the previous output string and a proposed single-letter next label, return whether appending that label would avoid three equal consecutive letters at the end. The existing output is valid.

**Examples**

\`\`\`text
output = "aab"
label = "b"
Output = true
\`\`\`

\`\`\`text
output = "aa"
label = "a"
Output = false
\`\`\`

\`\`\`text
output = ""
label = "a"
Output = true
\`\`\``,e=[{title:"Prevent a run of three",intuition:"The new letter can create a new violation only at the end.",approach:"Check the last two letters before committing the selected candidate.",hints:["Only a suffix of two identical letters can block a proposal."],code:`function solve(output, label) {
    let n = output.length;
    if (n < 2) {
        return true;
    }
    return output[n - 1] !== label || output[n - 2] !== label;
}`,pythonCode:`def solve(output, label):
    n = len(output)
    if n < 2:
        return True
    return output[n-1] != label or output[n-2] != label`,englishPseudocode:{javascript:`FUNCTION test a proposed next letter
    If fewer than two letters were written, allow the proposal
    Otherwise compare the proposal with each of the last two letters
    Reject it only when it repeats both letters`,python:`FUNCTION test a proposed next letter
    If fewer than two letters were written, allow the proposal
    Otherwise compare the proposal with each of the last two letters
    Reject it only when it repeats both letters`},walkthrough:`1. In output aab, the last two letters are a and b.
2. A proposed b would make abb at the end.
3. That run is only two, so return true.`,pythonWalkthrough:`1. In output aab, the last two letters are a and b.
2. A proposed b would make abb at the end.
3. That run is only two, so return true.`,explanation:"For the longest happy string, take the most frequent legal candidate and temporarily set aside one candidate if it would make a forbidden triple.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`output = "aab"
label = "b"
Output = true`}],n=[{args:["aab","b"],want:!0},{args:["aa","a"],want:!1},{args:["","a"],want:!0}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
