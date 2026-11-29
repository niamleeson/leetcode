const e=`A stack holds indices of earlier days still awaiting a warmer temperature, with temperatures nonincreasing from bottom to top. Given temperatures and the current day, pop newly resolved days and return [earlier index, waiting days] pairs in pop order.

**Examples**

\`\`\`text
temps = [75, 71, 69, 72]
pending = [0, 1, 2]
today = 3
Output = [[2, 1], [1, 2]]
\`\`\`

\`\`\`text
temps = [70, 70]
pending = [0]
today = 1
Output = []
\`\`\``,n=[{title:"Resolve the cooler days on top",intuition:"Only a strictly warmer reading ends a wait. Cooler pending days sit at the top where one new reading can resolve several of them.",approach:"Start with no resolved waits. Return the newly resolved waits.",hints:["A day can be removed only once its first strictly warmer reading appears."],code:`function solve(temps, pending, today) {
    const resolved = [];
    while (pending.length > 0 && temps[pending.at(-1)] < temps[today]) {
        const day = pending.pop();
        resolved.push([day, today - day]);
    }
    return resolved;
}`,pythonCode:`def solve(temps, pending, today):
    resolved = []
    while len(pending) > 0 and temps[pending[-1]] < temps[today]:
        day = pending.pop()
        resolved.append([day, today - day])
    return resolved`,englishPseudocode:{javascript:`FUNCTION resolve the cooler days on top
    Start with no resolved waits
    While the newest pending day is cooler than today:
        Remove that day from the stack
        Record how many days passed since it
    Return the newly resolved waits`,python:`FUNCTION resolve the cooler days on top
    Start with no resolved waits
    While the newest pending day is cooler than today:
        Remove that day from the stack
        Record how many days passed since it
    Return the newly resolved waits`},walkthrough:`Readings are [75, 71, 69, 72]. Today is day 3 at 72.
Pop day 2 at 69 and record [2, 1]. Pop day 1 at 71 and record [1, 2].
Day 0 at 75 keeps waiting. Return [[2, 1], [1, 2]].`,pythonWalkthrough:`Readings are [75, 71, 69, 72]. Today is day 3 at 72.
Pop day 2 at 69 and record [2, 1]. Pop day 1 at 71 and record [1, 2].
Day 0 at 75 keeps waiting. Return [[2, 1], [1, 2]].`,explanation:"When the top is already at least as warm as today, every older day below it is also at least as warm. The scan can stop.",timeComplexity:"O(P + 1)",spaceComplexity:"O(P + 1)",variables:{P:"Number of days popped. Space includes the returned pairs."},example:`temps = [75, 71, 69, 72]
pending = [0, 1, 2]
today = 3
Output = [[2, 1], [1, 2]]`}],t=[{args:[[75,71,69,72],[0,1,2],3],want:[[2,1],[1,2]]},{args:[[70,70],[0],1],want:[]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
