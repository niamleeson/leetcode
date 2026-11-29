const e=`Stations on a line are numbered from zero. reach[i] is the maximum forward distance you can travel from station i, and you may stop at any intermediate station. You begin at station zero and can stop instead of traveling. Give the highest score of any station you can survey. Both lists have the same positive length.

**Examples**

\`\`\`text
reach = [2, 0, 1, 0, 0]
scores = [3, 8, 4, 9, 99]
Output = 9
\`\`\`

\`\`\`text
reach = [0, 2]
scores = [-2, 10]
Output = -2
\`\`\`

\`\`\`text
reach = [0]
scores = [5]
Output = 5
\`\`\``,t=[{title:"Survey stations",intuition:"The reachable stations form a prefix because a journey can stop anywhere before its maximum distance. Any score inside that prefix is eligible.",approach:"Visit reachable stations in order, keeping the best score and extending the farthest known landing.",hints:["Can a valuable station beyond the current boundary help you reach it?"],code:`function solve(reach, scores) {
    let edge = 0;
    let best = scores[0];
    for (let i = 0; i < reach.length && i <= edge; i++) {
        best = Math.max(best, scores[i]);
        edge = Math.max(edge, i + reach[i]);
    }
    return best;
}`,pythonCode:`def solve(reach, scores):
    edge = 0
    best = scores[0]
    for i, distance in enumerate(reach):
        if i > edge:
            break
        best = max(best, scores[i])
        edge = max(edge, i + distance)
    return best`,englishPseudocode:{javascript:`FUNCTION Survey stations
    Begin with the starting station reachable and its score as the best.
    Visit stations in order while they are reachable:
        Record a higher survey score if this station offers one.
        Extend the travel boundary with the trip from this station.
    Return the best eligible score.`,python:`FUNCTION Survey stations
    Begin with the starting station reachable and its score as the best.
    Visit stations in order while they are reachable:
        Record a higher survey score if this station offers one.
        Extend the travel boundary with the trip from this station.
    Return the best eligible score.`},walkthrough:`For reach [2, 0, 1, 0, 0], station 0 opens access through 2 and scores 3.
Station 1 improves the best to 8. Station 2 reaches 3 and scores 4.
Station 3 improves the best to 9. Station 4 is unreachable, so its 99 cannot count. Return 9.`,pythonWalkthrough:`For reach [2, 0, 1, 0, 0], station 0 opens access through 2 and scores 3.
Station 1 improves the best to 8. Station 2 reaches 3 and scores 4.
Station 3 improves the best to 9. Station 4 is unreachable, so its 99 cannot count. Return 9.`,explanation:"The reach boundary decides which scores may enter the comparison. Starting the best at the first score also handles negative station scores.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of stations."},example:`reach = [2, 0, 1, 0, 0]
scores = [3, 8, 4, 9, 99]
Output = 9`}],n=[{args:[[2,0,1,0,0],[3,8,4,9,99]],want:9},{args:[[0,2],[-2,10]],want:-2},{args:[[0],[5]],want:5}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
