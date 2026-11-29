const e=`Given ASCII prefix text, a nonnegative repeat count, and already decoded inner text, return the text after resolving this one bracketed group.

**Examples**

\`\`\`text
prefix = "x"
count = 3
inner = "ab"
Output = "xababab"
\`\`\`

\`\`\`text
prefix = ""
count = 2
inner = "z"
Output = "zz"
\`\`\`

\`\`\`text
prefix = "q"
count = 0
inner = "m"
Output = "q"
\`\`\``,t=[{title:"Close one repetition frame",intuition:"A suspended outer frame needs exactly its prefix and repetition count to accept a completed inner group.",approach:"Repeat the completed inner text the requested number of times. Return the reconstructed text.",hints:["When a closing bracket appears, what two pieces of outer context are needed?"],code:`function solve(prefix, count, inner) {
    return prefix + inner.repeat(count);
}`,pythonCode:`def solve(prefix, count, inner):
    return prefix + inner * count`,englishPseudocode:{javascript:`FUNCTION close one repetition frame
    Repeat the completed inner text the requested number of times
    Place those copies after the saved outer prefix
    Return the reconstructed text`,python:`FUNCTION close one repetition frame
    Repeat the completed inner text the requested number of times
    Place those copies after the saved outer prefix
    Return the reconstructed text`},walkthrough:`The saved prefix is x, the count is 3, and the inner group has become ab.
Repeat ab three times to get ababab.
Attach it after x and return xababab.`,pythonWalkthrough:`The saved prefix is x, the count is 3, and the inner group has become ab.
Repeat ab three times to get ababab.
Attach it after x and return xababab.`,explanation:"Closing the innermost frame first allows its result to become part of the next outer frame.",timeComplexity:"O(P + 1)",spaceComplexity:"O(P + 1)",variables:{P:"Length of the resulting text. Space includes the returned text."},example:`prefix = "x"
count = 3
inner = "ab"
Output = "xababab"`}],n=[{args:["x",3,"ab"],want:"xababab"},{args:["",2,"z"],want:"zz"},{args:["q",0,"m"],want:"q"}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
