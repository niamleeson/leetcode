const t=`Seats are numbered with integers. Return the seat numbers starting at start and stopping just before stop. The inputs satisfy zero ≤ start ≤ stop ≤ 100.

**Examples**

\`\`\`text
start = 2
stop = 5
Output = [2, 3, 4]
\`\`\`

\`\`\`text
start = 2
stop = 2
Output = []
\`\`\``,e=[{title:"List the seats from start to stop",intuition:"A half-open boundary can also describe a range that starts after zero.",approach:"Visit seat numbers from the included start, stopping just before the excluded boundary.",hints:["Which seat number belongs to the next group?"],code:`function solve(start, stop) {
    const seats = [];
    for (let i = start; i < stop; i++) {
        seats.push(i);
    }
    return seats;
}`,pythonCode:`def solve(start, stop):
    seats = []
    for i in range(start, stop):
        seats.append(i)
    return seats`,englishPseudocode:{javascript:`FUNCTION list the seats from start to stop
    Start at the first included seat
    Visit consecutive seats until reaching the excluded boundary
    Return the seats you visited`,python:`FUNCTION list the seats from start to stop
    Start at the first included seat
    Visit consecutive seats until reaching the excluded boundary
    Return the seats you visited`},walkthrough:`For start 2 and stop 5, record 2, 3 and 4.
Seat 5 belongs to the next group. Return [2, 3, 4].`,pythonWalkthrough:`For start 2 and stop 5, record 2, 3 and 4.
Seat 5 belongs to the next group. Return [2, 3, 4].`,explanation:"When the boundaries coincide there are no seats between them to record.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"number of seats in the returned range"},example:`start = 2
stop = 5
Output = [2, 3, 4]`}],s=[{args:[2,5],want:[2,3,4]},{args:[2,2],want:[]},{args:[0,1],want:[0]}],n={descriptionMarkdown:t,solutions:e,cases:s};export{s as cases,n as default,t as descriptionMarkdown,e as solutions};
