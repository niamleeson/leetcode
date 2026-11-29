const e=`A queue is given from front to back and a new item should become its front. Begin with an empty helper queue, enqueue the new item, then transfer the original items in order. Return the helper queue from front to back.

**Examples**

\`\`\`text
queue = ["b", "a"]
value = "c"
Output = ["c", "b", "a"]
\`\`\`

\`\`\`text
queue = []
value = 4
Output = [4]
\`\`\``,t=[{title:"Move a pushed item to the queue front",intuition:"Placing the new item alone in a helper queue before transferring the old queue makes the newest item the first to leave.",approach:"Enqueue the new item into an empty helper queue. Return the helper in dequeue order.",hints:["When must you enqueue the new value so it leaves before all existing values?"],code:`function solve(queue, value) {
    const helper = [value];
    for (const item of queue) {
        helper.push(item);
    }
    return helper;
}`,pythonCode:`def solve(queue, value):
    helper = [value]
    for item in queue:
        helper.append(item)
    return helper`,englishPseudocode:{javascript:`FUNCTION move a pushed item to the queue front
    Enqueue the new item into an empty helper queue
    Transfer the old queue from front to back into the helper
    Return the helper in dequeue order`,python:`FUNCTION move a pushed item to the queue front
    Enqueue the new item into an empty helper queue
    Transfer the old queue from front to back into the helper
    Return the helper in dequeue order`},walkthrough:`The active queue has front-to-back order [b, a].
Enqueue c in the helper, then transfer b and a.
The helper order is [c, b, a]. Return it.`,pythonWalkthrough:`The active queue has front-to-back order [b, a].
Enqueue c in the helper, then transfer b and a.
The helper order is [c, b, a]. Return it.`,explanation:"Making the helper the new active queue gives a stack-style pop using an ordinary queue dequeue.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"Number of entries in the old queue."},example:`queue = ["b", "a"]
value = "c"
Output = ["c", "b", "a"]`}],n=[{args:[["b","a"],"c"],want:["c","b","a"]},{args:[[],4],want:[4]}],u={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,u as default,e as descriptionMarkdown,t as solutions};
