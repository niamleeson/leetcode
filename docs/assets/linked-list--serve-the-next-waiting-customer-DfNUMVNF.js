const e=`The front customer of each of two queues has an arrival timestamp, or null if the queue is empty. Serve the earlier arrival. On equal arrival times serve the second queue. Return 1, 2, or 0 when neither queue has a customer.

**Examples**

\`\`\`text
first = 7
second = 7
Output = 2
\`\`\`

\`\`\`text
first = 8
second = null
Output = 1
\`\`\``,t=[{title:"Serve the next waiting customer",intuition:"Only the two front candidates are eligible, and the changed tie rule must still apply when both are present.",approach:"Handle a missing second front, then give the first queue a win only for a strictly earlier arrival.",hints:["Which queue wins when both arrive at the same time?"],code:`function solve(first, second) {
    if (second === null) return first === null ? 0 : 1;
    if (first !== null && first < second) return 1;
    return 2;
}`,pythonCode:`def solve(first, second):
    if second is None:
        return 0 if first is None else 1
    if first is not None and first < second:
        return 1
    return 2`,englishPseudocode:{javascript:`FUNCTION serve the next waiting customer
    If the second queue is empty:
        Return the first queue if present, otherwise no queue
    If the first front arrived strictly earlier, return its queue
    Otherwise serve the second queue`,python:`FUNCTION serve the next waiting customer
    If the second queue is empty:
        Return the first queue if present, otherwise no queue
    If the first front arrived strictly earlier, return its queue
    Otherwise serve the second queue`},walkthrough:`1. The two front arrivals are at time 7. Both queues are live.
2. The first arrival is not earlier. The tie belongs to the second queue.
3. Return 2.`,pythonWalkthrough:`1. The two front arrivals are at time 7. Both queues are live.
2. The first arrival is not earlier. The tie belongs to the second queue.
3. Return 2.`,explanation:"The same head-selection step can support different priority or tie rules without consuming the losing queue.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 7
second = 7
Output = 2`}],n=[{args:[7,7],want:2},{args:[8,null],want:1},{args:[3,8],want:1},{args:[null,null],want:0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
