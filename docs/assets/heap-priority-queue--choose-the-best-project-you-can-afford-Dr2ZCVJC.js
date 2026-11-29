const t=`Each project is [required capital,nonnegative profit]. Given the current capital, return the greatest resulting capital after completing at most one eligible project. Required capital is a threshold and stays yours.

**Examples**

\`\`\`text
projects = [[1, 3], [2, 2], [5, 10]]
capital = 2
Output = 5
\`\`\`

\`\`\`text
projects = [[4, 8]]
capital = 1
Output = 1
\`\`\``,e=[{title:"Choose the best project you can afford",intuition:"Choosing the largest available nonnegative profit never reduces which projects will be affordable next.",approach:"Filter by initial capital for this round and maximize profit among eligible projects.",hints:["An expensive project cannot be selected until its threshold is reached."],code:`function solve(projects, capital) {
    let gain = 0;
    for (const project of projects) {
        if (project[0] <= capital) {
            gain = Math.max(gain, project[1]);
        }
    }
    return capital + gain;
}`,pythonCode:`def solve(projects, capital):
    gain = 0
    for project in projects:
        if project[0] <= capital:
            gain = max(gain,project[1])
    return capital+gain`,englishPseudocode:{javascript:`FUNCTION choose one affordable project
    Start with the option to take no profit
    For each project:
        If its threshold is affordable, compare its profit with the current best
    Add the best eligible profit to current capital
    Return the resulting capital`,python:`FUNCTION choose one affordable project
    Start with the option to take no profit
    For each project:
        If its threshold is affordable, compare its profit with the current best
    Add the best eligible profit to current capital
    Return the resulting capital`},walkthrough:`1. At capital 2, projects [1,3] and [2,2] are affordable but [5,10] is locked.
2. The greatest eligible profit is 3.
3. Return capital 5. This can unlock the formerly unavailable project.`,pythonWalkthrough:`1. At capital 2, projects [1,3] and [2,2] are affordable but [5,10] is locked.
2. The greatest eligible profit is 3.
3. Return capital 5. This can unlock the formerly unavailable project.`,explanation:"Across rounds, sorted capital thresholds unlock projects for a separate max-heap ordered by profit.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`projects = [[1, 3], [2, 2], [5, 10]]
capital = 2
Output = 5`}],a=[{args:[[[1,3],[2,2],[5,10]],2],want:5},{args:[[[4,8]],1],want:1}],o={descriptionMarkdown:t,solutions:e,cases:a};export{a as cases,o as default,t as descriptionMarkdown,e as solutions};
