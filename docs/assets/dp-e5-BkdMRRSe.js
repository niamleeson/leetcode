const e=`Add a third person and task. Identify two assignment orders that leave the same tasks for the next person, then reuse the count for that selection.

There are equally many people and tasks, at most 16. Each person lists distinct allowed task indices between zero and the number of tasks minus one.

**Examples**

\`\`\`text
allowed = [[0, 1, 2], [0, 1, 2], [0, 1, 2]]
Output = 6
\`\`\`

\`\`\`text
allowed = [[0], [0, 1], [2]]
Output = 1
\`\`\``,n=[{title:"Cache assignments",intuition:"Two earlier assignments using the same tasks leave exactly the same choices for the remaining people.",approach:"Cache assignment counts by the person and the set of tasks already taken.",hints:["Compare the tasks still available after the orders A then B and B then A."],code:`function solve(allowed) {
    const placeMemo = new Map();
    function place(person, used) {
        const key = JSON.stringify([person, used]);
        if (placeMemo.has(key)) return placeMemo.get(key);
        if (person === allowed.length) {
            const answer = 1;
            placeMemo.set(key, answer);
            return answer;
        }
        let ways = 0;
        for (const task of allowed[person]) {
            let bit = 1 << task;
            if (!(used & bit)) {
                ways += place(person + 1, used | bit);
            }
        }
        const answer = ways;
        placeMemo.set(key, answer);
        return answer;
    }
    return place(0, 0);
}`,pythonCode:`from functools import cache

def solve(allowed):
    @cache
    def place(person, used):
        if person == len(allowed):
            return 1
        ways = 0
        for task in allowed[person]:
            bit = 1 << task
            if not (used & bit):
                ways += place(person + 1, used | bit)
        return ways
    return place(0, 0)`,englishPseudocode:{javascript:`FUNCTION count assignments from a saved task set
    If this state has been solved, reuse its count
    If all people are assigned, count one completion
    For each allowed unused task, add the number of completions after assigning it
    Save the sum for this state and begin with nobody assigned`,python:`FUNCTION count assignments from a saved task set
    If this state has been solved, reuse its count
    If all people are assigned, count one completion
    For each allowed unused task, add the number of completions after assigning it
    Save the sum for this state and begin with nobody assigned`},walkthrough:`With three unrestricted people, first taking tasks 0 then 1 leaves task 2.
Taking 1 then 0 reaches the same state; reuse its one completion.
Each first task has two orders for the remaining tasks.
Return 6.`,pythonWalkthrough:`With three unrestricted people, first taking tasks 0 then 1 leaves task 2.
Taking 1 then 0 reaches the same state; reuse its one completion.
Each first task has two orders for the remaining tasks.
Return 6.`,explanation:"A cached count describes all future assignments. Each distinct prefix still contributes that count separately.",timeComplexity:"O(N × 2^N)",spaceComplexity:"O(2^N)",variables:{N:"Number of people and available tasks."},example:`allowed = [[0, 1, 2], [0, 1, 2], [0, 1, 2]]
Output = 6`}],t=[{args:[[[0,1,2],[0,1,2],[0,1,2]]],want:6},{args:[[[0],[0,1],[2]]],want:1}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
