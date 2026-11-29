const e=`A nonempty fixed-size ring has capacity cap, oldest slot head and current size. Remove the oldest entry. Return [new head,new size].

**Examples**

\`\`\`text
cap = 3
head = 2
size = 3
Output = [0, 2]
\`\`\`

\`\`\`text
cap = 5
head = 1
size = 1
Output = [2, 0]
\`\`\``,t=[{title:"Remove a rider from a circular queue",intuition:"The next physical slot is the new front, wrapping to zero at the end. One logical entry has been removed.",approach:"Advance the head around the ring and reduce the number of live entries.",hints:["Which slot follows the last physical slot?"],code:`function solve(cap, head, size) {
    return [(head + 1) % cap, size - 1];
}`,pythonCode:`def solve(cap, head, size):
    return [(head + 1) % cap, size - 1]`,englishPseudocode:{javascript:`FUNCTION remove a rider from a circular queue
    Move the front one slot forward with wraparound
    Subtract the removed entry from the live count
    Return the updated front and count`,python:`FUNCTION remove a rider from a circular queue
    Move the front one slot forward with wraparound
    Subtract the removed entry from the live count
    Return the updated front and count`},walkthrough:`1. Capacity 3, head 2, size 3. The removed item lies in physical slot 2.
2. Moving forward wraps to slot 0; two entries remain.
3. Return [0,2].`,pythonWalkthrough:`1. Capacity 3, head 2, size 3. The removed item lies in physical slot 2.
2. Moving forward wraps to slot 0; two entries remain.
3. Return [0,2].`,explanation:"A later insertion can reuse the freed slot without shifting any other value.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`cap = 3
head = 2
size = 3
Output = [0, 2]`}],n=[{args:[3,2,3],want:[0,2]},{args:[5,1,1],want:[2,0]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
