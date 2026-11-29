const e=`A voucher pays only for a trip of exactly two flights, first from source to a transfer city and then from there to destination. Given n numbered cities, distinct source and destination, and flights [from,to,cost] with nonnegative prices and no self-loops, return the smallest eligible total fare, or −1. A direct flight does not qualify.

**Examples**

\`\`\`text
n = 3
flights = [[0, 2, 1], [0, 1, 4], [1, 2, 3]]
source = 0
destination = 2
Output = 7
\`\`\`

\`\`\`text
n = 2
flights = [[0, 1, 5]]
source = 0
destination = 1
Output = -1
\`\`\`

\`\`\`text
n = 4
flights = [[0, 1, 8], [0, 3, 2], [3, 2, 3], [1, 2, 0]]
source = 0
destination = 2
Output = 5
\`\`\``,t=[{title:"The transfer voucher",intuition:"The second leg must depart from a city actually reached on the first leg. Treating the origin as a free first stop would let an ineligible direct flight qualify.",approach:"Compute the cheapest first leg to each transfer city, then inspect flights into the destination. Accept only a final leg paired with an actual first flight.",hints:["Would copying the one-flight answers into the final answer table permit an ineligible trip?"],code:`function solve(n, flights, source, destination) {
    const first = Array(n).fill(null);
    for (const [a, b, price] of flights) {
        if (a === source) {
            if (first[b] === null || price < first[b]) {
                first[b] = price;
            }
        }
    }
    let best = null;
    for (const [a, b, price] of flights) {
        if (b === destination && first[a] !== null) {
            const total = first[a] + price;
            if (best === null || total < best) {
                best = total;
            }
        }
    }
    if (best === null) {
        return -1;
    }
    return best;
}`,pythonCode:`def solve(n, flights, source, destination):
    first = [None] * n
    for a, b, price in flights:
        if a == source:
            if first[b] is None or price < first[b]:
                first[b] = price
    best = None
    for a, b, price in flights:
        if b == destination and first[a] is not None:
            total = first[a] + price
            if best is None or total < best:
                best = total
    if best is None:
        return -1
    return best`,englishPseudocode:{javascript:`FUNCTION the transfer voucher
    Record the cheapest single flight from the source to each possible first stop
    Begin without a qualifying full fare
    For each flight ending at the destination:
        If its departure city has a first-leg fare, combine the two fares
        Keep the cheapest eligible total
    Return the best total, or minus one when none exists`,python:`FUNCTION the transfer voucher
    Record the cheapest single flight from the source to each possible first stop
    Begin without a qualifying full fare
    For each flight ending at the destination:
        If its departure city has a first-leg fare, combine the two fares
        Keep the cheapest eligible total
    Return the best total, or minus one when none exists`},walkthrough:`For 3 cities, source 0 and destination 2, fares are 0→2 for 1, 0→1 for 4, 1→2 for 3.
The first-leg fares are unknown for 0, 4 for 1, and 1 for 2.
As a final leg 0→2 lacks a first flight to 0. The valid final leg 1→2 adds 3 to 4.
Return 7. The fare of 1 uses only one flight.`,pythonWalkthrough:`For 3 cities, source 0 and destination 2, fares are 0→2 for 1, 0→1 for 4, 1→2 for 3.
The first-leg fares are unknown for 0, 4 for 1, and 1 for 2.
As a final leg 0→2 lacks a first flight to 0. The valid final leg 1→2 adds 3 to 4.
Return 7. The fare of 1 uses only one flight.`,explanation:"Only explicitly paired legs enter the answer. All first-leg fares are finished before testing any second leg, so flight input order cannot change eligibility.",timeComplexity:"O(V + E)",spaceComplexity:"O(V)",variables:{V:"Number of cities.",E:"Number of flights."},example:`n = 3
flights = [[0, 2, 1], [0, 1, 4], [1, 2, 3]]
source = 0
destination = 2
Output = 7`}],n=[{args:[3,[[0,2,1],[0,1,4],[1,2,3]],0,2],want:7},{args:[2,[[0,1,5]],0,1],want:-1},{args:[4,[[0,1,8],[0,3,2],[3,2,3],[1,2,0]],0,2],want:5}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
