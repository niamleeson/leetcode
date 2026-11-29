const e=`A reader has already received a small block of ASCII characters. Given a nonnegative request size, return [delivered text, unread text]. Deliver as much of this block as requested, keeping the rest for later.

**Examples**

\`\`\`text
block = "abcd"
want = 2
Output = ["ab", "cd"]
\`\`\`

\`\`\`text
block = "xy"
want = 5
Output = ["xy", ""]
\`\`\``,t=[{title:"Keep the unread end of a block",intuition:"A block can contain more characters than the caller requested. Splitting it once keeps the excess available.",approach:"Stop the delivered prefix when the request or the block runs out. Return this prefix and everything after it.",hints:["Both pieces meet at the same cut."],code:`function solve(block, want) {
    const cut = Math.min(want, block.length);
    return [block.slice(0, cut), block.slice(cut)];
}`,pythonCode:`def solve(block, want):
    cut = min(want, len(block))
    return [block[:cut], block[cut:]]`,englishPseudocode:{javascript:`FUNCTION Keep the unread end of a block with block, want
    Stop the delivered prefix when the request or the block runs out.
    Return this prefix and everything after it.`,python:`FUNCTION Keep the unread end of a block with block, want
    Stop the delivered prefix when the request or the block runs out.
    Return this prefix and everything after it.`},walkthrough:`1. The block has four characters; only two are requested.
2. Deliver "ab".
3. The unread end is "cd". Return ["ab", "cd"].`,pythonWalkthrough:`1. The block has four characters; only two are requested.
2. Deliver "ab".
3. The unread end is "cd". Return ["ab", "cd"].`,explanation:"A reader that drops the unread suffix loses characters between calls.",timeComplexity:"O(B)",spaceComplexity:"O(B) including output",variables:{B:"number of characters in the block"},example:`block = "abcd"
want = 2
Output = ["ab", "cd"]`}],n=[{args:["abcd",2],want:["ab","cd"]},{args:["xy",5],want:["xy",""]},{args:["abc",0],want:["","abc"]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
