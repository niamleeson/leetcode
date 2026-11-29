const e='A finite event trace contains "done" and "cancel", each appearing exactly once. Set up an asynchronous result before replaying the events. The first signal to settle the result wins. Await it and return the winning signal.\n\n**Examples**\n\n```text\nevents = ["cancel", "done"]\nOutput = "cancel"\n```\n\n```text\nevents = ["done", "cancel"]\nOutput = "done"\n```',n=[{title:"Race a completion signal with a cancellation signal",intuition:"The two event sources share one observable outcome. Observers must be attached before either event is delivered.",hints:["When a cancelled operation eventually finishes, why should the caller still receive cancellation?"],approach:"Subscribe before replay. In JavaScript race the two promises; in Python settle one future from the first event.",code:`async function solve(events) {
    let finish;
    let cancel;
    const work = new Promise(resolve => { finish = () => resolve("done"); });
    const stopped = new Promise(resolve => { cancel = () => resolve("cancel"); });
    const winner = Promise.race([work, stopped]);
    for (const event of events) {
        if (event === "done") finish();
        else cancel();
    }
    return await winner;
}`,pythonCode:`import asyncio

async def solve(events):
    winner = asyncio.get_running_loop().create_future()
    def signal(event):
        if not winner.done():
            winner.set_result(event)
    for event in events:
        signal(event)
    return await winner`,walkthrough:`Connect both signals. For [cancel, done], cancel settles the observed result first.
The subsequent done signal cannot change the winner. Awaiting returns cancel.`,pythonWalkthrough:`Connect both signals. For [cancel, done], cancel settles the observed result first.
The subsequent done signal cannot change the winner. Awaiting returns cancel.`,explanation:"The race chooses the outcome visible to the caller. Stopping underlying work requires its own cancellation handling.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION race a completion signal with a cancellation signal
    Create an observable task for the first terminal signal
    Connect the completion and cancellation events before delivering either one
    Replay the events in their input order
    Return the winning signal from the awaited task`,python:`FUNCTION race a completion signal with a cancellation signal
    Create an observable task for the first terminal signal
    Connect the completion and cancellation events before delivering either one
    Replay the events in their input order
    Return the winning signal from the awaited task`},example:`events = ["cancel", "done"]
Output = "cancel"`}],t=[{args:[["cancel","done"]],want:"cancel"},{args:[["done","cancel"]],want:"done"}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
