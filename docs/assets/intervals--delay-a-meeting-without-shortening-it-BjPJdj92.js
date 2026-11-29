const t=`A meeting requested [start, end) and the chosen room becomes free at freeAt. Return the actual end time.

**Examples**

\`\`\`text
start = 3
end = 6
freeAt = 8
Output = 11
\`\`\`

\`\`\`text
start = 3
end = 6
freeAt = 0
Output = 6
\`\`\``,e=[{title:"Delay a meeting without shortening it",intuition:"Waiting shifts both endpoints equally.",approach:"Find how long the meeting lasts. Return the end after the full duration.",hints:["A delay changes the start, not the duration."],code:`function solve(start, end, freeAt) {
    const duration = end - start;
    return Math.max(start, freeAt) + duration;
}`,pythonCode:`def solve(start, end, freeAt):
    duration = end - start
    return max(start, freeAt) + duration`,englishPseudocode:{javascript:`FUNCTION Delay a meeting without shortening it
    Find how long the meeting lasts.
    Start when both the booking and its room are ready.
    Return the end after the full duration.`,python:`FUNCTION Delay a meeting without shortening it
    Find how long the meeting lasts.
    Start when both the booking and its room are ready.
    Return the end after the full duration.`},walkthrough:`A [3, 6) booking needs three units.
A room free at 8 can host it from 8 through time 11.`,pythonWalkthrough:`A [3, 6) booking needs three units.
A room free at 8 can host it from 8 through time 11.`,explanation:"When every room is busy, the earliest release sets the start. Equal release times are broken by room number.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`start = 3
end = 6
freeAt = 8
Output = 11`}],n=[{args:[3,6,8],want:11},{args:[3,6,0],want:6}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
