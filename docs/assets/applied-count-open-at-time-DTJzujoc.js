const t=`A meeting occupies a room from start inclusive to end exclusive. Return whether it occupies a room at time t. All times are integers and start is less than end.

**Examples**

\`\`\`text
start = 2
end = 5
t = 2
Output = true
\`\`\`

\`\`\`text
start = 2
end = 5
t = 5
Output = false
\`\`\``,e=[{title:"Does this meeting use a room now?",intuition:"A room becomes available exactly when its meeting ends.",approach:"Return whether the time has reached the start and is still before the end.",hints:["Which endpoint belongs to the meeting?"],code:`function solve(start, end, t) {
    return start <= t && t < end;
}`,pythonCode:`def solve(start, end, t):
    return start <= t < end`,englishPseudocode:{javascript:`FUNCTION Does this meeting use a room now? with start, end, t
    Return whether the time has reached the start and is still before the end.`,python:`FUNCTION Does this meeting use a room now? with start, end, t
    Return whether the time has reached the start and is still before the end.`},walkthrough:`1. At t = 2 the meeting has just started.
2. Its end is 5, still in the future. Return true.`,pythonWalkthrough:`1. At t = 2 the meeting has just started.
2. Its end is 5, still in the future. Return true.`,explanation:"This is the half-open convention used when a new meeting can reuse a room at the previous meeting’s end.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`start = 2
end = 5
t = 2
Output = true`}],n=[{args:[2,5,2],want:!0},{args:[2,5,5],want:!1},{args:[2,5,1],want:!1}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
