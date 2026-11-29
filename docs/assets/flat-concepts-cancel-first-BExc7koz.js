const e='Events are "tick", "done" or "cancel". Ticks do not finish the job. Return the first terminal event, or "pending" if neither terminal event occurs.\n\n**Examples**\n\n```text\nevents = ["tick", "cancel", "done"]\nOutput = "cancel"\n```\n\n```text\nevents = ["tick"]\nOutput = "pending"\n```',n=[{title:"Keep the first terminal event",intuition:"Completion and cancellation compete to settle the same job just once.",hints:["Once cancellation has won, can a later successful completion replace it?"],approach:"Stop at the first event that can settle the operation.",code:`function solve(events) {
    for (const event of events) {
        if (event !== "tick") return event;
    }
    return "pending";
}`,pythonCode:`def solve(events):
    for event in events:
        if event != "tick":
            return event
    return "pending"`,walkthrough:`For [tick, cancel, done], ignore the tick. Cancellation is next, so return cancel.
The later completion cannot reopen the job.`,pythonWalkthrough:`For [tick, cancel, done], ignore the tick. Cancellation is next, so return cancel.
The later completion cannot reopen the job.`,explanation:"The decision is about event order, even when the two paths are delivered by different callbacks.",timeComplexity:"O(N + 1)",spaceComplexity:"O(1)",variables:{N:"number of notifications"},englishPseudocode:{javascript:`FUNCTION keep the first terminal event
    Read the notifications in order
        Ignore a tick because the job is still running
        Return the first completion or cancellation
    If neither arrived, report pending`,python:`FUNCTION keep the first terminal event
    Read the notifications in order
        Ignore a tick because the job is still running
        Return the first completion or cancellation
    If neither arrived, report pending`},example:`events = ["tick", "cancel", "done"]
Output = "cancel"`}],t=[{args:[["tick","cancel","done"]],want:"cancel"},{args:[["tick"]],want:"pending"},{args:[["done","cancel"]],want:"done"}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
