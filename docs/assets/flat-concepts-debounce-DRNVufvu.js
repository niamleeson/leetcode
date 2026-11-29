const e=`Given strictly increasing call times and a positive wait, return the trailing debounce firing times. A firing at the exact time of a new call happens first. Allow the final pending timer to finish.

**Examples**

\`\`\`text
arrivals = [1, 3, 8]
wait = 3
Output = [6, 11]
\`\`\`

\`\`\`text
arrivals = []
wait = 2
Output = []
\`\`\``,n=[{title:"Find every trailing debounce time",intuition:"Only the final deadline in an uninterrupted burst survives.",hints:["Which deadline remains after there are no more arrivals?"],approach:"Replay the two-arrival decision while keeping only the latest deadline.",code:`function solve(arrivals, wait) {
    const fired = [];
    let due = null;
    for (const t of arrivals) {
        if (due !== null && due <= t) fired.push(due);
        due = t + wait;
    }
    if (due !== null) fired.push(due);
    return fired;
}`,pythonCode:`def solve(arrivals, wait):
    fired = []
    due = None
    for t in arrivals:
        if due is not None and due <= t:
            fired.append(due)
        due = t + wait
    if due is not None:
        fired.append(due)
    return fired`,walkthrough:`For calls [1, 3, 8] and wait 3, set deadline 4, then replace it with 6.
At time 8 the callback for 6 has already run, so save 6. Set deadline 11.
The final timer runs at 11. Return [6, 11].`,pythonWalkthrough:`For calls [1, 3, 8] and wait 3, set deadline 4, then replace it with 6.
At time 8 the callback for 6 has already run, so save 6. Set deadline 11.
The final timer runs at 11. Return [6, 11].`,explanation:"Rearming a timer makes closely spaced calls coalesce into one callback after the last call.",timeComplexity:"O(N + 1)",spaceComplexity:"O(K + 1)",variables:{N:"number of arrivals",K:"number of firings returned"},englishPseudocode:{javascript:`FUNCTION find every trailing debounce time
    Keep the one pending deadline, initially absent
    For each arrival:
        Save a prior firing if its time has already come
        Set a fresh deadline from this arrival
    Save the last pending firing and return all times`,python:`FUNCTION find every trailing debounce time
    Keep the one pending deadline, initially absent
    For each arrival:
        Save a prior firing if its time has already come
        Set a fresh deadline from this arrival
    Save the last pending firing and return all times`},example:`arrivals = [1, 3, 8]
wait = 3
Output = [6, 11]`}],a=[{args:[[1,3,8],3],want:[6,11]},{args:[[],2],want:[]},{args:[[1,4],3],want:[4,7]}],i={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,i as default,e as descriptionMarkdown,n as solutions};
