const e=`A single ASCII block is already buffered. Two calls request a nonnegative number of characters each. Return [first delivery, second delivery, unread text]. Neither call fetches another block.

**Examples**

\`\`\`text
block = "abcd"
first = 1
second = 2
Output = ["a", "bc", "d"]
\`\`\`

\`\`\`text
block = "xy"
first = 5
second = 2
Output = ["xy", "", ""]
\`\`\``,t=[{title:"Serve two reads from one saved buffer",intuition:"The second request starts at the first unread character after the first delivery.",approach:"Stop the first delivery at its request size or the end of the buffer. From that cut, advance by the second request, stopping at the buffer end. Return the first piece, second piece and unread remainder.",hints:["Which position marks the start of the second delivery?"],code:`function solve(block, first, second) {
    const a = Math.min(first, block.length);
    const b = Math.min(a + second, block.length);
    return [block.slice(0, a), block.slice(a, b), block.slice(b)];
}`,pythonCode:`def solve(block, first, second):
    a = min(first, len(block))
    b = min(a + second, len(block))
    return [block[:a], block[a:b], block[b:]]`,englishPseudocode:{javascript:`FUNCTION Serve two reads from one saved buffer with block, first, second
    Stop the first delivery at its request size or the end of the buffer.
    From that cut, advance by the second request, stopping at the buffer end.
    Return the first piece, second piece and unread remainder.`,python:`FUNCTION Serve two reads from one saved buffer with block, first, second
    Stop the first delivery at its request size or the end of the buffer.
    From that cut, advance by the second request, stopping at the buffer end.
    Return the first piece, second piece and unread remainder.`},walkthrough:`1. Deliver the first character "a" from "abcd". The unread buffer is "bcd".
2. The next call requests two characters. Deliver "bc".
3. Return ["a", "bc", "d"].`,pythonWalkthrough:`1. Deliver the first character "a" from "abcd". The unread buffer is "bcd".
2. The next call requests two characters. Deliver "bc".
3. Return ["a", "bc", "d"].`,explanation:"The cuts only move forward, so repeated calls cannot duplicate or skip buffered characters.",timeComplexity:"O(B)",spaceComplexity:"O(B) including output",variables:{B:"number of buffered characters"},example:`block = "abcd"
first = 1
second = 2
Output = ["a", "bc", "d"]`}],r=[{args:["abcd",1,2],want:["a","bc","d"]},{args:["xy",5,2],want:["xy","",""]},{args:["cat",0,2],want:["","ca","t"]}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
