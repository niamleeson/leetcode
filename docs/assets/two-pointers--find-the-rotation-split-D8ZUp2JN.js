const t=`Given a positive array length n and a nonnegative right rotation k, return how many original entries form the suffix moved to the front after ignoring whole turns.

**Examples**

\`\`\`text
n = 5
k = 7
Output = 2
\`\`\`

\`\`\`text
n = 4
k = 8
Output = 0
\`\`\``,e=[{title:"Find the rotation split",intuition:"Every complete turn puts every value back in its original position.",approach:"Remove every complete turn from the rotation count.",hints:["After rotating by exactly the length, where is the first entry?"],code:`function solve(n, k) {
    return k % n;
}`,pythonCode:`def solve(n, k):
    return k % n`,englishPseudocode:{javascript:`FUNCTION find the rotation split
    Remove every complete turn from the rotation count
    Return how many entries still have to move to the front`,python:`FUNCTION find the rotation split
    Remove every complete turn from the rotation count
    Return how many entries still have to move to the front`},walkthrough:`With length 5, rotating 7 places includes one full turn of 5.
Two positions remain, so the last two entries move to the front.
Return 2.`,pythonWalkthrough:`With length 5, rotating 7 places includes one full turn of 5.
Two positions remain, so the last two entries move to the front.
Return 2.`,explanation:"The rotation split sizes the two segments. Reversing the whole array puts those segments in the right order, and reversing each segment restores its internal order.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 5
k = 7
Output = 2`}],n=[{args:[5,7],want:2},{args:[4,8],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
