const e=`A pending entry carries cost queued. The best distance currently stored for that vertex is best, which is no larger than queued. Return whether this entry still needs to be expanded.

Here the saved value is a tentative best, as in Path with Minimum Effort. Network Delay Time instead records finalized vertices, a distinction practiced before that problem.

**Examples**

\`\`\`text
queued = 9
best = 4
Output = false
\`\`\`

\`\`\`text
queued = 4
best = 4
Output = true
\`\`\``,t=[{title:"Discard an outdated path entry",intuition:"A later improvement can leave an older, more expensive entry in the heap.",approach:"Compare the entry’s stored cost with the latest recorded cost for the same vertex.",hints:["What changed after the expensive entry was first inserted?"],code:`function solve(queued, best) {
    return queued === best;
}`,pythonCode:`def solve(queued, best):
    return queued == best`,englishPseudocode:{javascript:`FUNCTION discard an outdated path entry
    Return whether the queued cost still equals the best known cost`,python:`FUNCTION discard an outdated path entry
    Return whether the queued cost still equals the best known cost`},walkthrough:`The heap offers cost 9 for a vertex now reachable for 4.
Since 9 exceeds 4, return false and skip the outdated entry.`,pythonWalkthrough:`The heap offers cost 9 for a vertex now reachable for 4.
Since 9 exceeds 4, return false and skip the outdated entry.`,explanation:"A queue with lazy insertion can hold both entries. The cheaper entry supplies all useful outgoing relaxations.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`queued = 9
best = 4
Output = false`}],n=[{args:[9,4],want:!1},{args:[4,4],want:!0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
