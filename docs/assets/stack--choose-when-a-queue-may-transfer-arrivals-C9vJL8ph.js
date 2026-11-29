const e=`The arrival and departure stacks store entries bottom to top. A queue implemented with these stacks has at least one item. Peek at its oldest item, transferring arrivals only if needed. Return [oldest,arrivals,departures].

**Examples**

\`\`\`text
arrivals = [3]
departures = [2, 1]
Output = [1, [3], [2, 1]]
\`\`\`

\`\`\`text
arrivals = [4, 5]
departures = []
Output = [4, [], [5, 4]]
\`\`\``,t=[{title:"Choose when a queue may transfer arrivals",intuition:"If the departure stack holds an item, its top is older than every arrival. Transferring early would let a newer entry jump the line.",approach:"Transfer only on an empty departure stack, then read its top.",hints:["Is the current oldest item already exposed?"],code:`function solve(arrivals, departures) {
    if (departures.length === 0) {
        while (arrivals.length > 0) {
            departures.push(arrivals.pop());
        }
    }
    return [departures.at(-1), arrivals, departures];
}`,pythonCode:`def solve(arrivals, departures):
    if len(departures) == 0:
        while len(arrivals) > 0:
            departures.append(arrivals.pop())
    return [departures[-1],arrivals,departures]`,englishPseudocode:{javascript:`FUNCTION peek at a queue split across two stacks
    If older departures are still waiting, leave both stacks alone
    Otherwise move arrivals onto the departure stack to expose the oldest
    Read its top without consuming it
    Return that item and both stack states`,python:`FUNCTION peek at a queue split across two stacks
    If older departures are still waiting, leave both stacks alone
    Otherwise move arrivals onto the departure stack to expose the oldest
    Read its top without consuming it
    Return that item and both stack states`},walkthrough:`1. Arrivals [3] are newer than the older items in departures [2,1].
2. The departure stack still has an item, so do not transfer 3.
3. Read the top 1. Return [1,[3],[2,1]].`,pythonWalkthrough:`1. Arrivals [3] are newer than the older items in departures [2,1].
2. The departure stack still has an item, so do not transfer 3.
3. Read the top 1. Return [1,[3],[2,1]].`,explanation:"New arrivals can accumulate safely while older entries are served. Each will be transferred at most once.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"Number of arrivals available for transfer; extra slots may be appended to the departure array."},example:`arrivals = [3]
departures = [2, 1]
Output = [1, [3], [2, 1]]`}],a=[{args:[[3],[2,1]],want:[1,[3],[2,1]]},{args:[[4,5],[]],want:[4,[],[5,4]]}],r={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,r as default,e as descriptionMarkdown,t as solutions};
