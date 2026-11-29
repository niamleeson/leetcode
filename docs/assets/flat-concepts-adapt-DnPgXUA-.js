const e=`A toy reader calls its completion callback exactly once. It passes either an integer result or the error string "unavailable". Wrap this interface as an awaitable. Return [true, value] for success or [false, "unavailable"] for failure.

**Examples**

\`\`\`text
value = 0
failed = false
Output = [true, 0]
\`\`\`

\`\`\`text
value = 7
failed = true
Output = [false, "unavailable"]
\`\`\``,a=[{title:"Wrap a callback result in an awaitable",intuition:"One callback carries two different outcomes. A promise or future must settle on the matching success or error branch.",hints:["When the result is zero, which separate signal tells you whether it failed?"],approach:"Route the callback’s two outcomes to task completion or failure before waiting for it.",code:`async function solve(value, failed) {
    function read(done) {
        if (failed) done(null, "unavailable");
        else done(value, null);
    }
    const task = new Promise((resolve, reject) => {
        read((number, error) => {
            if (error !== null) reject(new Error(error));
            else resolve(number);
        });
    });
    try {
        return [true, await task];
    } catch (error) {
        return [false, error.message];
    }
}`,pythonCode:`import asyncio

async def solve(value, failed):
    def read(done):
        if failed:
            done(None, "unavailable")
        else:
            done(value, None)
    task = asyncio.get_running_loop().create_future()
    def finish(number, error):
        if error is not None:
            task.set_exception(ValueError(error))
        else:
            task.set_result(number)
    read(finish)
    try:
        return [True, await task]
    except ValueError as error:
        return [False, str(error)]`,walkthrough:`The reader is given zero and failed is false. Its callback receives number 0 and no error.
Complete the task successfully with 0. Await it and return [true, 0].`,pythonWalkthrough:`The reader is given zero and failed is false. Its callback receives number 0 and no error.
Complete the task successfully with 0. Await it and return [true, 0].`,explanation:"Testing the error separately preserves a valid zero result. Both branches finish the task.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION wrap a callback result in an awaitable
    Create a task that has not completed
    Call the reader with a completion callback:
        When an error arrives, fail the task with that error
        Otherwise complete the task with the received number
    Wait for the task and return its success result or its error`,python:`FUNCTION wrap a callback result in an awaitable
    Create a task that has not completed
    Call the reader with a completion callback:
        When an error arrives, fail the task with that error
        Otherwise complete the task with the received number
    Wait for the task and return its success result or its error`},example:`value = 0
failed = false
Output = [true, 0]`}],r=[{args:[0,!1],want:[!0,0]},{args:[7,!0],want:[!1,"unavailable"]},{args:[-3,!1],want:[!0,-3]}],t={descriptionMarkdown:e,solutions:a,cases:r};export{r as cases,t as default,e as descriptionMarkdown,a as solutions};
