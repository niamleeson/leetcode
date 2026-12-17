const e='Write `solve(a, b)` for two lowercase English letters. Return true if they are consecutive in either direction around the circular alphabet a through z. The steps z → a and a → z both count. Identical letters stay distinct from consecutive letters.\n\n**Examples**\n\n```text\na = "a"\nb = "z"\nOutput = true\n```\n\n```text\na = "x"\nb = "z"\nOutput = false\n```',t=[{title:"Check whether two letters cancel",intuition:"The character codes for adjacent lowercase letters differ by one. The circular alphabet adds one more neighboring pair: its two ends.",approach:"Take the absolute code-point difference. Accept one for an ordinary pair and 25 for the two ends of the alphabet.",hints:["What happens to the sign of the difference when the letters switch places?","How far apart are the two ends in the original linear alphabet?"],code:`function solve(a, b) {
    const gap = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
    return gap === 1 || gap === 25;
}`,pythonCode:`def solve(a, b):
    gap = abs(ord(a) - ord(b))
    return gap == 1 or gap == 25`,englishPseudocode:{javascript:`FUNCTION check whether two letters cancel
    Read the numeric code for each lowercase letter.
    Take their absolute difference.
    Return whether it is 1 or 25.`,python:`FUNCTION check whether two letters cancel
    Read the numeric code for each lowercase letter.
    Take their absolute difference.
    Return whether it is 1 or 25.`},walkthrough:"For a and z the codes are 97 and 122. The absolute difference is 25. Return true for the pair that crosses the end of the alphabet.",pythonWalkthrough:"For a and z the codes are 97 and 122. The absolute difference is 25. Return true for the pair that crosses the end of the alphabet.",explanation:"Ordinary consecutive letters have a code gap of 1. Among lowercase English letters, only a and z have a gap of 25.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = "a"
b = "z"
Output = true`}],a=[{args:["a","z"],want:!0},{args:["x","z"],want:!1},{args:["c","b"],want:!0},{args:["m","n"],want:!0},{args:["a","a"],want:!1},{args:["z","a"],want:!0}],n={question:"Why does testing gap ≤ 1 accidentally cancel aa and miss za?",answer:"Equal letters have gap 0, while z and a have gap 25. The two accepted gaps are exactly 1 and 25."},r={descriptionMarkdown:e,solutions:t,cases:a,designCheck:n};export{a as cases,r as default,e as descriptionMarkdown,n as designCheck,t as solutions};
