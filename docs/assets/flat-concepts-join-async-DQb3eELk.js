const t=`Two independent tasks each complete with their own supplied number. Start both without waiting for the first result. Wait for both together and return their two values in input order.

**Examples**

\`\`\`text
a = 7
b = 2
Output = [7, 2]
\`\`\`

\`\`\`text
a = 0
b = 0
Output = [0, 0]
\`\`\``,e=[{title:"Collect the results of two asynchronous tasks",intuition:"The operation that waits for both tasks preserves the argument order in its returned results.",hints:["Which output position belongs to the second task?"],approach:"Join the two tasks through a single wait and return its ordered results.",code:`async function solve(a, b) {
    const first = Promise.resolve(a);
    const second = Promise.resolve(b);
    return await Promise.all([first, second]);
}`,pythonCode:`import asyncio

async def solve(a, b):
    async def read(value):
        return value
    first = asyncio.create_task(read(a))
    second = asyncio.create_task(read(b))
    return await asyncio.gather(first, second)`,walkthrough:`The first task produces 7 and the second produces 2.
When both are done, the first result occupies slot 0 and the second slot 1.
Return [7, 2].`,pythonWalkthrough:`The first task produces 7 and the second produces 2.
When both are done, the first result occupies slot 0 and the second slot 1.
Return [7, 2].`,explanation:"The value list is ordered by the supplied tasks even when their completion order differs.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION collect the results of two asynchronous tasks
    Start the first and the second tasks
    Wait until both have produced their values
    Return the values in the order the tasks were supplied`,python:`FUNCTION collect the results of two asynchronous tasks
    Start the first and the second tasks
    Wait until both have produced their values
    Return the values in the order the tasks were supplied`},example:`a = 7
b = 2
Output = [7, 2]`}],s=[{args:[7,2],want:[7,2]},{args:[0,0],want:[0,0]},{args:[-3,1],want:[-3,1]}],n={descriptionMarkdown:t,solutions:e,cases:s};export{s as cases,n as default,t as descriptionMarkdown,e as solutions};
