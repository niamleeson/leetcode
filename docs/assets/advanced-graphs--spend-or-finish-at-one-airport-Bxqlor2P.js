const t=`A nonempty trail stores airport names, newest last. For its final airport you receive a list of unspent destinations in reverse alphabetical order, plus a list of finished airports. Make exactly one traversal action; return [trail, destinations, finished].

**Examples**

\`\`\`text
trail = ["A", "B"]
destinations = []
finished = []
Output = [["A"], [], ["B"]]
\`\`\`

\`\`\`text
trail = ["A"]
destinations = ["C", "B"]
finished = []
Output = [["A", "B"], ["C"], []]
\`\`\``,e=[{title:"Spend or finish at one airport",intuition:"An airport belongs on the finished list only when it has no departures left. Spending a ticket extends the unfinished trail instead.",approach:"Use one available departure to extend the unfinished trail. At an airport with no departure, move that airport from the trail to the finished list.",hints:["The smallest available destination is last in reverse alphabetical order."],code:`function solve(trail, destinations, finished) {
    if (destinations.length > 0) {
        const destination = destinations.pop();
        trail.push(destination);
    } else {
        const airport = trail.pop();
        finished.push(airport);
    }
    return [trail, destinations, finished];
}`,pythonCode:`def solve(trail, destinations, finished):
    if len(destinations) > 0:
        destination = destinations.pop()
        trail.append(destination)
    else:
        airport = trail.pop()
        finished.append(airport)
    return [trail, destinations, finished]`,englishPseudocode:{javascript:`FUNCTION spend or finish at one airport
    If the airport at the end of the trail has a departure:
        Remove the last destination and extend the trail to it
    Otherwise:
        Remove the airport from the trail and record it as finished
    Return the three updated lists`,python:`FUNCTION spend or finish at one airport
    If the airport at the end of the trail has a departure:
        Remove the last destination and extend the trail to it
    Otherwise:
        Remove the airport from the trail and record it as finished
    Return the three updated lists`},walkthrough:`The unfinished trail is [A,B], and B has no tickets left.
Remove B from that trail and append it to the initially empty finished list.
Return [["A"],[],["B"]].`,pythonWalkthrough:`The unfinished trail is [A,B], and B has no tickets left.
Remove B from that trail and append it to the initially empty finished list.
Return [["A"],[],["B"]].`,explanation:"A finished dead end can already be known to belong at the far end of the final trip even when earlier airports still have unspent departures.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`trail = ["A", "B"]
destinations = []
finished = []
Output = [["A"], [], ["B"]]`}],n=[{args:[["A","B"],[],[]],want:[["A"],[],["B"]]},{args:[["A"],["C","B"],[]],want:[["A","B"],["C"],[]]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
