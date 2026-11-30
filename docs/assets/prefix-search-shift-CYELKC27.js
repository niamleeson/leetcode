const e=`A word has length n. Its longest proper prefix that is also a suffix has length border, between zero and n−1. Return the shift at which that suffix starts.

**Examples**

\`\`\`text
n = 6
border = 4
Output = 2
\`\`\`

\`\`\`text
n = 5
border = 3
Output = 2
\`\`\``,t=[{title:"Find the shift described by a border",intuition:"Align the matching prefix with the suffix that ends at the final letter. Whatever precedes the suffix is the proposed repeating block.",hints:["In ababab, where does the final abab begin?"],approach:"Count the letters before the known ending by subtracting its length from the whole length.",code:`function solve(n, border) {
    return n - border;
}`,pythonCode:`def solve(n, border):
    return n - border`,englishPseudocode:{javascript:`FUNCTION turn a border into a shift
    Remove the length of the matching ending from the whole length
    Return the number of letters before that ending`,python:`FUNCTION turn a border into a shift
    Remove the length of the matching ending from the whole length
    Return the number of letters before that ending`},walkthrough:"For ababab the matching prefix/suffix abab has length 4. The suffix begins after the first 2 letters, at position 2. That shift aligns the word with itself wherever the copies overlap.",pythonWalkthrough:"For ababab the matching prefix/suffix abab has length 4. The suffix begins after the first 2 letters, at position 2. That shift aligns the word with itself wherever the copies overlap.",explanation:"The longest proper overlap gives the shortest positive shift with agreement throughout the overlap.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 6
border = 4
Output = 2`}],n=[{args:[6,4],want:2},{args:[5,3],want:2},{args:[4,0],want:4}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
