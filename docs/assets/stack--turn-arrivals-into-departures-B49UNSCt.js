const e='A stack contains arrivals in order from oldest to newest, with its top at the end. Transfer every item onto a new empty stack and return that stack with its top still at the end.\n\n**Examples**\n\n```text\narrivals = ["a", "b", "c"]\nOutput = ["c", "b", "a"]\n```\n\n```text\narrivals = []\nOutput = []\n```',t=[{title:"Turn arrivals into departures",intuition:"Moving an entire stack onto another stack reverses access order once. The oldest arrival becomes the next departure.",approach:"Create an empty departure stack. Return the departure stack.",hints:["Follow where the first arrival ends up after every transfer."],code:`function solve(arrivals) {
    const departures = [];
    while (arrivals.length > 0) {
        departures.push(arrivals.pop());
    }
    return departures;
}`,pythonCode:`def solve(arrivals):
    departures = []
    while len(arrivals) > 0:
        departures.append(arrivals.pop())
    return departures`,englishPseudocode:{javascript:`FUNCTION turn arrivals into departures
    Create an empty departure stack
    While an arrival remains:
        Pop the newest remaining arrival and push it onto departures
    Return the departure stack`,python:`FUNCTION turn arrivals into departures
    Create an empty departure stack
    While an arrival remains:
        Pop the newest remaining arrival and push it onto departures
    Return the departure stack`},walkthrough:`Arrivals [a, b, c] have c on top.
Move c, then b, then a, producing [c, b, a].
The top is now the oldest arrival a. Return [c, b, a].`,pythonWalkthrough:`Arrivals [a, b, c] have c on top.
Move c, then b, then a, producing [c, b, a].
The top is now the oldest arrival a. Return [c, b, a].`,explanation:"A queue implemented with two stacks can postpone this transfer until the departure stack is empty.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of arrival entries."},example:`arrivals = ["a", "b", "c"]
Output = ["c", "b", "a"]`}],a=[{args:[["a","b","c"]],want:["c","b","a"]},{args:[[]],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,r as default,e as descriptionMarkdown,t as solutions};
