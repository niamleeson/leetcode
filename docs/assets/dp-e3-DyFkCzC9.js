const e=`With A and C already marked, list the keys you can still take. Return the new selection after taking B.

The choice is an unused shelf key. The shelf has at most 20 keys.

**Examples**

\`\`\`text
shelf = ["A", "B", "C"]
mask = 5
choice = "B"
Output = [["B"], 7]
\`\`\`

\`\`\`text
shelf = ["A", "B"]
mask = 0
choice = "A"
Output = [["A", "B"], 1]
\`\`\``,n=[{title:"Try one unused key",intuition:"An empty bit identifies a possible next key. Setting just the chosen bit records that move.",approach:"Collect keys with clear bits, then turn on the bit for the chosen key.",hints:["What does a zero in the current mask mean?"],code:`function solve(shelf, mask, choice) {
    let unused = [];
    for (let i = 0; i < shelf.length; i++) {
        if (!(mask & (1 << i))) {
            unused.push(shelf[i]);
        }
    }
    let i = shelf.indexOf(choice);
    return [unused, mask | (1 << i)];
}`,pythonCode:`def solve(shelf, mask, choice):
    unused = []
    for i in range(len(shelf)):
        if not (mask & (1 << i)):
            unused.append(shelf[i])
    i = shelf.index(choice)
    return [unused, mask | (1 << i)]`,englishPseudocode:{javascript:`FUNCTION choose an unused key
    List keys whose positions are clear
    Find the shelf position of the chosen key
    Set its bit and return the options and the new selection`,python:`FUNCTION choose an unused key
    List keys whose positions are clear
    Find the shelf position of the chosen key
    Set its bit and return the options and the new selection`},walkthrough:`Mask 5 holds A and C.
Only B has a clear bit.
Set its bit, worth 2, to get 7.
Return [[B], 7].`,pythonWalkthrough:`Mask 5 holds A and C.
Only B has a clear bit.
Set its bit, worth 2, to get 7.
Return [[B], 7].`,explanation:"Returning options before updating the selection shows which moves were legal at the start.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"Number of keys in a selection."},example:`shelf = ["A", "B", "C"]
mask = 5
choice = "B"
Output = [["B"], 7]`}],t=[{args:[["A","B","C"],5,"B"],want:[["B"],7]},{args:[["A","B"],0,"A"],want:[["A","B"],1]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
