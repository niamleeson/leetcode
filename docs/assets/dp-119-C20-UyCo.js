const t=`For “ab” and “ac”, the final letters differ. Dropping the final letter from either one leaves a common subsequence of length one. Use those two answers to fill this cell.

The two inputs are the supplied common lengths after omitting each of two different final letters.

**Examples**

\`\`\`text
withoutFirst = 1
withoutSecond = 1
Output = 1
\`\`\`

\`\`\`text
withoutFirst = 1
withoutSecond = 3
Output = 3
\`\`\``,e=[{title:"Choose what to skip",intuition:"Different final letters cannot match each other, so at least one is omitted. The two supplied answers already cover both omissions.",approach:"Select the greater of the two supplied omission lengths.",hints:["Try leaving out each of the two different final letters."],code:`function solve(withoutFirst, withoutSecond) {
    return Math.max(withoutFirst, withoutSecond);
}`,pythonCode:`def solve(withoutFirst, withoutSecond):
    return max(withoutFirst, withoutSecond)`,englishPseudocode:{javascript:`FUNCTION fill one cell when the final letters differ
    Compare omitting the first word’s final letter with omitting the second’s
    Return the larger shared length`,python:`FUNCTION fill one cell when the final letters differ
    Compare omitting the first word’s final letter with omitting the second’s
    Return the larger shared length`},walkthrough:`1. For ab and ac, dropping b leaves a and ac with length 1.
2. Dropping c leaves ab and a with length 1.
3. Keep either best length and return 1.`,pythonWalkthrough:`1. For ab and ac, dropping b leaves a and ac with length 1.
2. Dropping c leaves ab and a with length 1.
3. Keep either best length and return 1.`,explanation:"The mismatch disallows pairing the two final letters together. One side or the other may still contribute a match with an earlier letter.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`withoutFirst = 1
withoutSecond = 1
Output = 1`}],n=[{args:[1,1],want:1},{args:[1,3],want:3}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
