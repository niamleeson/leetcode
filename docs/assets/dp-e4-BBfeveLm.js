const e=`Two people can each do either task. Count assignments where each task is used once. Carry the used-task selection into the second decision.

There are equally many people and tasks, at most 12. Each person lists distinct allowed task indices between zero and the number of tasks minus one.

**Examples**

\`\`\`text
allowed = [[0, 1], [0, 1]]
Output = 2
\`\`\`

\`\`\`text
allowed = [[1], [1]]
Output = 0
\`\`\``,n=[{title:"Assign two tasks",intuition:"Each person chooses one unused task. Finishing the last person completes exactly one assignment.",approach:"Assign the next person an unused allowed task and recursively count completions.",hints:["Once the first person takes a task, who else may take it?"],code:`function solve(allowed) {
    function place(person, used) {
        if (person === allowed.length) {
            return 1;
        }
        let ways = 0;
        for (const task of allowed[person]) {
            let bit = 1 << task;
            if (!(used & bit)) {
                ways += place(person + 1, used | bit);
            }
        }
        return ways;
    }
    return place(0, 0);
}`,pythonCode:`def solve(allowed):
    def place(person, used):
        if person == len(allowed):
            return 1
        ways = 0
        for task in allowed[person]:
            bit = 1 << task
            if not (used & bit):
                ways += place(person + 1, used | bit)
        return ways
    return place(0, 0)`,englishPseudocode:{javascript:`FUNCTION assign a task to each person
    Explore assignments for the next person and the tasks already taken
        If every person is assigned, count one completed assignment
        Try each allowed unused task and add the number of ways to finish
    Start with no people assigned and no tasks taken`,python:`FUNCTION assign a task to each person
    Explore assignments for the next person and the tasks already taken
        If every person is assigned, count one completed assignment
        Try each allowed unused task and add the number of ways to finish
    Start with no people assigned and no tasks taken`},walkthrough:`A takes task 0: B can only take 1, one completion.
A takes task 1: B can only take 0, one more.
Return 2.`,pythonWalkthrough:`A takes task 0: B can only take 1, one completion.
A takes task 1: B can only take 0, one more.
Return 2.`,explanation:"Adding branch counts works because two branches differ in the current person’s assignment.",timeComplexity:"O(N × N!)",spaceComplexity:"O(N)",variables:{N:"Number of people and available tasks."},example:`allowed = [[0, 1], [0, 1]]
Output = 2`}],s=[{args:[[[0,1],[0,1]]],want:2},{args:[[[1],[1]]],want:0}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
