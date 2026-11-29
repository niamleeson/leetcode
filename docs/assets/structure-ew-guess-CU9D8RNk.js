const e=`A route has already cost spent. A lower bound on its remaining cost is estimate. Return the smallest total cost that could still be possible under this estimate. Both costs are nonnegative.

**Examples**

\`\`\`text
spent = 3
estimate = 4
Output = 7
\`\`\`

\`\`\`text
spent = 9
estimate = 0
Output = 9
\`\`\``,t=[{title:"Score one unfinished route",intuition:"Money already spent cannot be recovered. Add it to the most optimistic remaining estimate.",hints:["Which part of the total is already known exactly?"],approach:"Add the cost so far to the lower bound for what lies ahead.",explanation:"A* uses this lower-bound score when deciding which unfinished route to explore.",code:`function solve(spent, estimate) {
    return spent + estimate;
}`,pythonCode:`def solve(spent, estimate):
    return spent + estimate`,englishPseudocode:{javascript:`FUNCTION score one unfinished route
    Return the cost already paid together with the least possible remaining cost.`,python:`FUNCTION score one unfinished route
    Return the cost already paid together with the least possible remaining cost.`},walkthrough:`Three units are already spent.
At least four more are needed.
The route therefore costs at least 7. Return 7.`,pythonWalkthrough:`Three units are already spent.
At least four more are needed.
The route therefore costs at least 7. Return 7.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`spent = 3
estimate = 4
Output = 7`}],n=[{args:[3,4],want:7},{args:[9,0],want:9},{args:[0,2],want:2}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
