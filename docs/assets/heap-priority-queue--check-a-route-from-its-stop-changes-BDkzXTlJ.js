const e=`A list gives the net change in passengers at each stop. The car starts empty and the changes describe valid trips. Return whether occupancy stays within capacity for the entire route.

**Examples**

\`\`\`text
changes = [0, 2, 0, 1, -3]
capacity = 2
Output = false
\`\`\`

\`\`\`text
changes = [2, 0, -2]
capacity = 2
Output = true
\`\`\``,t=[{title:"Check a route from its stop changes",intuition:"The number aboard after a stop is the sum of every change through that stop.",approach:"Track occupancy along the route and stop on the first overload.",hints:["Should you compare the change itself or the load after applying it?"],code:`function solve(changes, capacity) {
    let load = 0;
    for (const change of changes) {
        load += change;
        if (load > capacity) return false;
    }
    return true;
}`,pythonCode:`def solve(changes, capacity):
    load = 0
    for change in changes:
        load += change
        if load > capacity:
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION check a route from its stop changes
    Start with an empty car
    For each stop in travel order:
        Apply the net passenger change
        Return false if the load exceeds available seats
    Return true after every stop fits`,python:`FUNCTION check a route from its stop changes
    Start with an empty car
    For each stop in travel order:
        Apply the net passenger change
        Return false if the load exceeds available seats
    Return true after every stop fits`},walkthrough:`1. Changes [0,2,0,1,-3] and capacity 2. The first three stops leave 0, 2 and 2 riders.
2. At the fourth stop the net +1 raises the load to 3, above capacity.
3. Return false immediately.`,pythonWalkthrough:`1. Changes [0,2,0,1,-3] and capacity 2. The first three stops leave 0, 2 and 2 riders.
2. At the fourth stop the net +1 raises the load to 3, above capacity.
3. Return false immediately.`,explanation:"This scan reconstructs the load without updating every location inside each trip.",timeComplexity:"O(S)",spaceComplexity:"O(1)",variables:{S:"number of stops"},example:`changes = [0, 2, 0, 1, -3]
capacity = 2
Output = false`}],a=[{args:[[0,2,0,1,-3],2],want:!1},{args:[[2,0,-2],2],want:!0}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
