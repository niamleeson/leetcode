const a="For each daily temperature return how many days until the first strictly warmer day. Use zero when no later day qualifies.\n\n**Examples**\n\n```text\ntemps = [5, 3, 4, 6]\nOutput = [3, 1, 1, 0]\n```\n\n```text\ntemps = [5, 5]\nOutput = [0, 0]\n```",t=[{title:"Finish the waiting-time table",intuition:"Only unresolved days need to wait on the stack. A strictly warmer arrival closes every cooler day currently on top.",approach:"Start with zero waits and an empty stack of day indices. For each arriving day. Return the waits.",hints:["Can an equal temperature resolve a waiting day?"],code:`function solve(temps) {
    const waits = Array(temps.length).fill(0);
    const pending = [];
    for (let day = 0; day < temps.length; day++) {
        while (pending.length && temps[pending.at(-1)] < temps[day]) {
            const earlier = pending.pop();
            waits[earlier] = day - earlier;
        }
        pending.push(day);
    }
    return waits;
}`,pythonCode:`def solve(temps):
    waits = [0] * len(temps)
    pending = []
    for day in range(len(temps)):
        while len(pending) > 0 and temps[pending[-1]] < temps[day]:
            earlier = pending.pop()
            waits[earlier] = day - earlier
        pending.append(day)
    return waits`,englishPseudocode:{javascript:`FUNCTION finish the waiting-time table
    Start with zero waits and an empty stack of day indices
    For each arriving day:
        While it is warmer than the day on top, pop that day and write the distance
        Push the arriving day to await its own answer
    Return the waits`,python:`FUNCTION finish the waiting-time table
    Start with zero waits and an empty stack of day indices
    For each arriving day:
        While it is warmer than the day on top, pop that day and write the distance
        Push the arriving day to await its own answer
    Return the waits`},walkthrough:`1. In [5,3,4,6], days 0 and 1 wait. Day 2 at 4 resolves day 1 with a wait of 1.
2. Day 3 at 6 resolves day 2 after 1 day and day 0 after 3 days.
3. Day 3 has no later reading. Return [3,1,1,0].`,pythonWalkthrough:`1. In [5,3,4,6], days 0 and 1 wait. Day 2 at 4 resolves day 1 with a wait of 1.
2. Day 3 at 6 resolves day 2 after 1 day and day 0 after 3 days.
3. Day 3 has no later reading. Return [3,1,1,0].`,explanation:"A waiting day is popped by the first strictly higher temperature because it remains available until that comparison succeeds.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of days, including the stack and result"},example:`temps = [5, 3, 4, 6]
Output = [3, 1, 1, 0]`}],e=[{args:[[5,3,4,6]],want:[3,1,1,0]},{args:[[5,5]],want:[0,0]},{args:[[]],want:[]}],n={descriptionMarkdown:a,solutions:t,cases:e};export{e as cases,n as default,a as descriptionMarkdown,t as solutions};
