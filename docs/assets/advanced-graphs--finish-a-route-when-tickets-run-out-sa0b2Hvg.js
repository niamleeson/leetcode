const t=`Outgoing destinations for each airport are already sorted in reverse alphabetical order. Starting at start, use every ticket exactly once and return the alphabetically earliest itinerary. The input guarantees a complete itinerary from start.

**Examples**

\`\`\`text
outgoing = {"A": ["C", "B"], "C": ["A"]}
start = "A"
Output = ["A", "C", "A", "B"]
\`\`\`

\`\`\`text
outgoing = {}
start = "JFK"
Output = ["JFK"]
\`\`\``,e=[{title:"Finish a route when tickets run out",intuition:"A vertex with no unused departure must end the current unfinished trail. Recording finished airports backward lets earlier detours splice into the route.",approach:"Follow the smallest remaining ticket. When stuck, save the top airport and back up until more tickets can be spent.",hints:["At a dead end, which end of the final itinerary have you just discovered?"],code:`function solve(outgoing, start) {
    const stack = [start];
    const finished = [];
    while (stack.length) {
        const airport = stack[stack.length - 1];
        const choices = outgoing[airport];
        if (choices && choices.length) {
            stack.push(choices.pop());
        } else {
            finished.push(stack.pop());
        }
    }
    return finished.reverse();
}`,pythonCode:`def solve(outgoing, start):
    stack = [start]
    finished = []
    while stack:
        airport = stack[-1]
        choices = outgoing.get(airport)
        if choices:
            stack.append(choices.pop())
        else:
            finished.append(stack.pop())
    return finished[::-1]`,englishPseudocode:{javascript:`FUNCTION finish a route when tickets run out
    Put the start airport on the working route
    While that route contains airports:
        If the last airport has a ticket, spend the alphabetically first one and extend the route
        Otherwise move the last airport to the finished list
    Reverse the finished airports to recover travel order`,python:`FUNCTION finish a route when tickets run out
    Put the start airport on the working route
    While that route contains airports:
        If the last airport has a ticket, spend the alphabetically first one and extend the route
        Otherwise move the last airport to the finished list
    Reverse the finished airports to recover travel order`},walkthrough:`A has reverse-sorted departures [C,B]; C has [A].
Follow A to B.
B is stuck, so finish B.
Back at A follow C, then A.
Finish A, C, A in that order.
Reverse [B,A,C,A] to get [A,C,A,B].`,pythonWalkthrough:`A has reverse-sorted departures [C,B]; C has [A].
Follow A to B.
B is stuck, so finish B.
Back at A follow C, then A.
Finish A, C, A in that order.
Reverse [B,A,C,A] to get [A,C,A,B].`,explanation:"The final B must come after the cycle through C because B has no departure. The full itinerary problem builds and sorts the outgoing lists from individual tickets.",timeComplexity:"O(E + 1)",spaceComplexity:"O(E + 1)",variables:{E:"number of tickets"},example:`outgoing = {"A": ["C", "B"], "C": ["A"]}
start = "A"
Output = ["A", "C", "A", "B"]`}],n=[{args:[{A:["C","B"],C:["A"]},"A"],want:["A","C","A","B"]},{args:[{},"JFK"],want:["JFK"]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
