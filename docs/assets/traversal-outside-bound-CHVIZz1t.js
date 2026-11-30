const e=`Read x at index i. Return the newest index seen outside the inclusive range low through high. bad is the previous such index, or -1.

**Examples**

\`\`\`text
bad = 1
i = 4
x = 6
low = 2
high = 5
Output = 4
\`\`\`

\`\`\`text
bad = -1
i = 0
x = 2
low = 2
high = 5
Output = -1
\`\`\``,n=[{title:"Remember the last disallowed position",intuition:"Only strict violations make a new barrier. Every later valid slice must start after it.",approach:"Compare the new value with both ends of the allowed range. Move the saved barrier only for a strict violation.",hints:["Is a value exactly equal to the lower or upper limit forbidden?"],code:`function solve(bad, i, x, low, high) {
    if (x < low || x > high) return i;
    return bad;
}`,pythonCode:`def solve(bad, i, x, low, high):
    if x < low or x > high:
        return i
    return bad`,englishPseudocode:{javascript:`FUNCTION remember the last disallowed position
    If the new value falls outside either bound, record its position
    Otherwise keep the earlier forbidden position`,python:`FUNCTION remember the last disallowed position
    If the new value falls outside either bound, record its position
    Otherwise keep the earlier forbidden position`},explanation:"Any slice that begins on or before this new barrier and ends here contains a forbidden value. Touching either bound is allowed.",walkthrough:"With bad=1, i=4, x=6 and range [2,5], 6 exceeds 5. The newest forbidden index becomes 4.",pythonWalkthrough:"With bad=1, i=4, x=6 and range [2,5], 6 exceeds 5. The newest forbidden index becomes 4.",example:`bad = 1
i = 4
x = 6
low = 2
high = 5
Output = 4`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],t=[{args:[1,4,6,2,5],want:4},{args:[-1,0,2,2,5],want:-1},{args:[1,4,1,2,5],want:4}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
