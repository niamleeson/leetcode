const e=`changes holds the current signed rider changes for each stop. A new trip boards riders at start and drops them off at end. Return the changes after adding this one trip. Both positions are valid and start precedes end.

**Examples**

\`\`\`text
changes = [0, 2, 0, -2, 0]
riders = 3
start = 3
end = 4
Output = [0, 2, 0, 1, -3]
\`\`\`

\`\`\`text
changes = [0, 0, 0]
riders = 1
start = 0
end = 2
Output = [1, 0, -1]
\`\`\``,t=[{title:"Record a trip at its two stops",intuition:"One trip changes the car’s occupancy when passengers board and when they leave. Intermediate stops inherit the load.",approach:"Add the passengers to the pickup event and subtract the same number at the drop-off event.",hints:["What should a trip contribute at a stop strictly between its endpoints?"],code:`function solve(changes, riders, start, end) {
    changes[start] += riders;
    changes[end] -= riders;
    return changes;
}`,pythonCode:`def solve(changes, riders, start, end):
    changes[start] += riders
    changes[end] -= riders
    return changes`,englishPseudocode:{javascript:`FUNCTION record a trip at its two stops
    Add the new riders at their boarding stop
    Remove the same number at their exit stop
    Return the accumulated stop changes`,python:`FUNCTION record a trip at its two stops
    Add the new riders at their boarding stop
    Remove the same number at their exit stop
    Return the accumulated stop changes`},walkthrough:`1. Existing changes [0,2,0,-2,0] describe 2 riders leaving at stop 3. A new trip takes 3 riders from stop 3 to 4.
2. At stop 3 combine −2 and +3 into +1. Stop 4 becomes −3.
3. Return [0,2,0,1,-3].`,pythonWalkthrough:`1. Existing changes [0,2,0,-2,0] describe 2 riders leaving at stop 3. A new trip takes 3 riders from stop 3 to 4.
2. At stop 3 combine −2 and +3 into +1. Stop 4 becomes −3.
3. Return [0,2,0,1,-3].`,explanation:"Independent trip changes can share a slot, so one later scan can process every stop exactly once.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`changes = [0, 2, 0, -2, 0]
riders = 3
start = 3
end = 4
Output = [0, 2, 0, 1, -3]`}],n=[{args:[[0,2,0,-2,0],3,3,4],want:[0,2,0,1,-3]},{args:[[0,0,0],1,0,2],want:[1,0,-1]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
