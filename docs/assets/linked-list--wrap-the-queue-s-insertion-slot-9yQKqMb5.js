const t=`A circular queue has a positive capacity, a zero-based front slot, and size strictly less than capacity. Return the slot for the next insertion.

**Examples**

\`\`\`text
front = 4
size = 2
capacity = 5
Output = 1
\`\`\`

\`\`\`text
front = 2
size = 0
capacity = 3
Output = 2
\`\`\``,n=[{title:"Wrap the queue’s insertion slot",intuition:"The queue order is logical even where its storage wraps around.",approach:"Offset the front by the size and wrap using the capacity.",hints:["The first open slot comes just after all size occupied slots."],code:`function solve(front, size, capacity) {
    return (front + size) % capacity;
}`,pythonCode:`def solve(front, size, capacity):
    return (front + size) % capacity`,englishPseudocode:{javascript:`FUNCTION find the open queue tail
    Count forward from the front past all occupied slots
    Wrap to slot zero upon passing the final slot
    Return the insertion slot`,python:`FUNCTION find the open queue tail
    Count forward from the front past all occupied slots
    Wrap to slot zero upon passing the final slot
    Return the insertion slot`},walkthrough:`1. With capacity 5, front 4 and size 2, slots 4 and 0 are occupied.
2. Two positions past 4 would be slot 6 on a straight line.
3. Wrap 6 back to slot 1.`,pythonWalkthrough:`1. With capacity 5, front 4 and size 2, slots 4 and 0 are occupied.
2. Two positions past 4 would be slot 6 on a straight line.
3. Wrap 6 back to slot 1.`,explanation:"Track size separately so identical head and tail positions can represent distinct empty and full states.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`front = 4
size = 2
capacity = 5
Output = 1`}],e=[{args:[4,2,5],want:1},{args:[2,0,3],want:2}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
