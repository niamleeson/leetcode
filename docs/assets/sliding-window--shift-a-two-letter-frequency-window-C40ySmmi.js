const n=`A window over a and b has counts [number of a, number of b]. One existing letter leaves and one new letter arrives. Return the updated counts. Both letters are either a or b.

**Examples**

\`\`\`text
counts = [2, 1]
outgoing = "a"
incoming = "b"
Output = [1, 2]
\`\`\`

\`\`\`text
counts = [0, 2]
outgoing = "b"
incoming = "b"
Output = [0, 2]
\`\`\``,t=[{title:"Shift a two-letter frequency window",intuition:"A frequency window applies the sliding-sum update independently to the letter that leaves and the letter that enters.",approach:"Remove one occurrence from the outgoing letter’s count. Return both updated counts.",hints:["The outgoing and incoming letters can occupy the same counter."],code:`function solve(counts, outgoing, incoming) {
    const letters = "ab";
    counts[letters.indexOf(outgoing)] -= 1;
    counts[letters.indexOf(incoming)] += 1;
    return counts;
}`,pythonCode:`def solve(counts, outgoing, incoming):
    letters = "ab"
    counts[letters.index(outgoing)] -= 1
    counts[letters.index(incoming)] += 1
    return counts`,englishPseudocode:{javascript:`FUNCTION shift a two-letter frequency window
    Remove one occurrence from the outgoing letter’s count
    Add one occurrence to the incoming letter’s count
    Return both updated counts`,python:`FUNCTION shift a two-letter frequency window
    Remove one occurrence from the outgoing letter’s count
    Add one occurrence to the incoming letter’s count
    Return both updated counts`},walkthrough:`The window aba has counts [2, 1].
Removing a gives [1, 1]. Adding b gives [1, 2].
Return [1, 2] for the window bab.`,pythonWalkthrough:`The window aba has counts [2, 1].
Removing a gives [1, 1]. Adding b gives [1, 2].
Return [1, 2] for the window bab.`,explanation:"The total count remains the window width. Equal frequency tables at that width identify permutations.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`counts = [2, 1]
outgoing = "a"
incoming = "b"
Output = [1, 2]`}],e=[{args:[[2,1],"a","b"],want:[1,2]},{args:[[0,2],"b","b"],want:[0,2]}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
