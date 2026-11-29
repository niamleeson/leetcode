const n=`A window string contains distinct lowercase ASCII letters and the next letter is about to enter. Return the shortest prefix length to remove so the window can accept it without a repeat.

**Examples**

\`\`\`text
window = "cab"
incoming = "a"
Output = 2
\`\`\`

\`\`\`text
window = "cab"
incoming = "z"
Output = 0
\`\`\``,e=[{title:"Remove one conflicting letter",intuition:"The old occurrence must leave. Everything after that old occurrence can stay.",approach:"Scan the existing window from the left. Return zero when there is no conflict.",hints:["Would removing only the letters before the old occurrence fix the conflict?"],code:`function solve(window, incoming) {
    for (let i = 0; i < window.length; i++) {
        if (window[i] === incoming) {
            return i + 1;
        }
    }
    return 0;
}`,pythonCode:`def solve(window, incoming):
    for i in range(len(window)):
        if window[i] == incoming:
            return i + 1
    return 0`,englishPseudocode:{javascript:`FUNCTION remove one conflicting letter
    Scan the existing window from the left
        If this position holds the incoming letter:
            Return the prefix length through this position
    Return zero when there is no conflict`,python:`FUNCTION remove one conflicting letter
    Scan the existing window from the left
        If this position holds the incoming letter:
            Return the prefix length through this position
    Return zero when there is no conflict`},walkthrough:`The old window cab is distinct. The next letter is a.
At position 0 see c; at position 1 find a.
Remove c and a, leaving b. Return prefix length 2.`,pythonWalkthrough:`The old window cab is distinct. The next letter is a.
At position 0 see c; at position 1 find a.
Remove c and a, leaving b. Return prefix length 2.`,explanation:"Shrinking through the old occurrence keeps the longest legal suffix ending immediately before the new letter.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"Number of letters already in the window."},example:`window = "cab"
incoming = "a"
Output = 2`}],t=[{args:["cab","a"],want:2},{args:["cab","z"],want:0}],i={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,i as default,n as descriptionMarkdown,e as solutions};
