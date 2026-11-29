const e="A lab log contains integer readings or null to retract the most recent surviving reading. Every retraction has a reading to remove. Return the minimum surviving reading after each event, using null when the log is empty.\n\n**Examples**\n\n```text\nevents = [5, 2, 2, null, null]\nOutput = [5, 2, 2, 2, 5]\n```\n\n```text\nevents = [3, null]\nOutput = [3, null]\n```\n\n```text\nevents = []\nOutput = []\n```",n=[{title:"Lowest reading after each revision",intuition:"Undo returns the log to an earlier depth. The minimum recorded at that depth is immediately valid again, even with duplicate minima.",approach:"Combine the undo discipline of a score stack with one saved running minimum per remaining reading.",hints:["Which data should survive a retraction of just one of two equal lows?"],code:`function solve(events) {
    let minimums = [];
    let history = [];
    for (const value of events) {
        if (value === null) {
            minimums.pop();
        } else {
            if (minimums.length === 0) {
                minimums.push(value);
            } else {
                minimums.push(Math.min(value, minimums.at(-1)));
            }
        }
        if (minimums.length === 0) {
            history.push(null);
        } else {
            history.push(minimums.at(-1));
        }
    }
    return history;
}`,pythonCode:`def solve(events):
    minimums = []
    history = []
    for value in events:
        if value is None:
            minimums.pop()
        elif len(minimums) == 0:
            minimums.append(value)
        else:
            minimums.append(min(value,minimums[-1]))
        if len(minimums) == 0:
            history.append(None)
        else:
            history.append(minimums[-1])
    return history`,englishPseudocode:{javascript:`FUNCTION report the live minimum after each revision
    Keep a minimum for every surviving depth of the log
    For a retraction, remove the latest minimum
    For a new reading, save the better of it and the previous minimum
    Record the resulting top minimum, or an empty result when the log is empty
    Return the reports in event order`,python:`FUNCTION report the live minimum after each revision
    Keep a minimum for every surviving depth of the log
    For a retraction, remove the latest minimum
    For a new reading, save the better of it and the previous minimum
    Record the resulting top minimum, or an empty result when the log is empty
    Return the reports in event order`},walkthrough:`1. Readings 5,2,2 produce minima 5,2,2.
2. The first retraction leaves the older 2. The next exposes 5.
3. Return [5,2,2,2,5] for [5,2,2,null,null].`,pythonWalkthrough:`1. Readings 5,2,2 produce minima 5,2,2.
2. The first retraction leaves the older 2. The next exposes 5.
3. Return [5,2,2,2,5] for [5,2,2,null,null].`,explanation:"The task requests minima alone, so storing the full readings on an additional stack would be redundant.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of events and requested output reports."},example:`events = [5, 2, 2, null, null]
Output = [5, 2, 2, 2, 5]`}],t=[{args:[[5,2,2,null,null]],want:[5,2,2,2,5]},{args:[[3,null]],want:[3,null]},{args:[[]],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
