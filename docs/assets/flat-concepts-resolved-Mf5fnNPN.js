const e="An asynchronous task completes with the supplied small integer. Await the task and return its value plus one. The example completes immediately so it can run deterministically.\n\n**Examples**\n\n```text\nvalue = 4\nOutput = 5\n```\n\n```text\nvalue = -1\nOutput = 0\n```",t=[{title:"Read the value of one completed task",intuition:"An asynchronous call gives the caller an awaitable. Awaiting it supplies the actual value to the addition.",hints:["What should addition receive: the pending task or the integer it produces?"],approach:"Wait for one known result before doing arithmetic with it.",code:`async function solve(value) {
    const task = Promise.resolve(value);
    const result = await task;
    return result + 1;
}`,pythonCode:`async def solve(value):
    async def read():
        return value
    result = await read()
    return result + 1`,walkthrough:`The task for 4 completes with 4. Waiting yields the number 4.
Add one and return 5.`,pythonWalkthrough:`The task for 4 completes with 4. Waiting yields the number 4.
Add one and return 5.`,explanation:"The caller of this solution can itself await the returned result. No timer or network is needed for the example.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION read the value of one completed task
    Create an asynchronous task that yields the given number
    Wait for its value
    Return the received number increased by one`,python:`FUNCTION read the value of one completed task
    Create an asynchronous task that yields the given number
    Wait for its value
    Return the received number increased by one`},example:`value = 4
Output = 5`}],n=[{args:[4],want:5},{args:[-1],want:0},{args:[0],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
