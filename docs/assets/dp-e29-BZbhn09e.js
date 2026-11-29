const t=`Given counts [2, 5, 3, 4], return the sum of the first three.

The window width is between zero and the list length.

**Examples**

\`\`\`text
counts = [2, 5, 3, 4]
width = 3
Output = 10
\`\`\`

\`\`\`text
counts = [3, 4]
width = 0
Output = 0
\`\`\``,e=[{title:"Add a window of counts",intuition:"The first window contains the prefix ending just before its width.",approach:"Take the prefix of the requested width and add its entries.",hints:["Where does a width-three prefix stop?"],code:`function solve(counts, width) {
    return counts.slice(0, width).reduce((total, value) => total + value, 0);
}`,pythonCode:`def solve(counts, width):
    return sum(counts[:width])`,englishPseudocode:{javascript:`FUNCTION total the first window
    Take the requested number of entries from the beginning
    Add their counts and return the sum`,python:`FUNCTION total the first window
    Take the requested number of entries from the beginning
    Add their counts and return the sum`},walkthrough:`Take 2, 5 and 3 from [2,5,3,4].
The running sum goes 2, 7, 10.
Return 10.`,pythonWalkthrough:`Take 2, 5 and 3 from [2,5,3,4].
The running sum goes 2, 7, 10.
Return 10.`,explanation:"Each selected entry contributes once; entries beyond the initial window do not affect its total.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"Number of entries in the window."},example:`counts = [2, 5, 3, 4]
width = 3
Output = 10`}],n=[{args:[[2,5,3,4],3],want:10},{args:[[3,4],0],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
