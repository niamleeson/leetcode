const e=`A full circular array holds candidate indices. Its oldest candidate must expire and no newer candidate is dominated by incoming. Remove the front and append incoming at the back. Return [updated physical storage,new head,new size].

**Examples**

\`\`\`text
slots = [6, 7, 5]
head = 2
incoming = 8
Output = [[6, 7, 8], 0, 3]
\`\`\`

\`\`\`text
slots = [9]
head = 0
incoming = 10
Output = [[10], 0, 1]
\`\`\``,n=[{title:"Expire then append across a ring boundary",intuition:"Expiring the oldest entry changes the logical start without shifting stored values. The freed physical slot can hold the newest entry.",approach:"Advance the head, recompute the insertion slot, and restore the queue size.",hints:["Moving a head changes which entry is first even when nothing in the array has moved."],code:`function solve(slots, head, incoming) {
    let k = slots.length;
    head = (head + 1) % k;
    let size = k - 1;
    let free = (head + size) % k;
    slots[free] = incoming;
    return [slots, head, size + 1];
}`,pythonCode:`def solve(slots, head, incoming):
    k = len(slots)
    head = (head+1) % k
    size = k-1
    free = (head+size) % k
    slots[free] = incoming
    return [slots,head,size+1]`,englishPseudocode:{javascript:`FUNCTION replace the oldest circular candidate
    Advance the head one wrapped slot to expire the oldest
    Reduce the live count to reveal one free slot
    Locate the free back slot and store the incoming index
    Return the physical storage, head and restored size`,python:`FUNCTION replace the oldest circular candidate
    Advance the head one wrapped slot to expire the oldest
    Reduce the live count to reveal one free slot
    Locate the free back slot and store the incoming index
    Return the physical storage, head and restored size`},walkthrough:`1. Storage [6,7,5], head 2 represents live indices [5,6,7].
2. Index 5 expires. The head wraps to slot 0 and size falls to 2.
3. Append 8 in free slot 2. Return [[6,7,8],0,3].`,pythonWalkthrough:`1. Storage [6,7,5], head 2 represents live indices [5,6,7].
2. Index 5 expires. The head wraps to slot 0 and size falls to 2.
3. Append 8 in free slot 2. Return [[6,7,8],0,3].`,explanation:"The full JavaScript algorithm also removes dominated back entries by decreasing size. These operations preserve the same logical candidate order as a Python deque.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`slots = [6, 7, 5]
head = 2
incoming = 8
Output = [[6, 7, 8], 0, 3]`}],t=[{args:[[6,7,5],2,8],want:[[6,7,8],0,3]},{args:[[9],0,10],want:[[10],0,1]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
