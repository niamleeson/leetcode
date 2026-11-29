const e=`Return the common subsequence length for “a” and “a”, then for “a” and “b”. Allow an empty match.

The two arguments each contain one letter.

**Examples**

\`\`\`text
a = "a"
b = "a"
Output = 1
\`\`\`

\`\`\`text
a = "a"
b = "b"
Output = 0
\`\`\``,t=[{title:"Match two letters",intuition:"Two single letters can share either the one letter itself or only the empty subsequence.",approach:"Test the two letters once and return the length of the resulting match.",hints:["Can a one-letter word ever contribute two letters to a shared sequence?"],code:`function solve(a, b) {
    if (a === b) return 1;
    return 0;
}`,pythonCode:`def solve(a, b):
    if a == b:
        return 1
    return 0`,englishPseudocode:{javascript:`FUNCTION match two single letters
    Return one when the two letters match
    Otherwise return zero`,python:`FUNCTION match two single letters
    Return one when the two letters match
    Otherwise return zero`},walkthrough:`1. Compare a with a.
2. The same letter can be selected once from each input.
3. Return 1.`,pythonWalkthrough:`1. Compare a with a.
2. The same letter can be selected once from each input.
3. Return 1.`,explanation:"When the letters differ, the empty subsequence is still shared, so its length of zero is a valid answer.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = "a"
b = "a"
Output = 1`}],n=[{args:["a","a"],want:1},{args:["a","b"],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
