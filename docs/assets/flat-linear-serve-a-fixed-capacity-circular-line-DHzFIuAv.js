const e=`Positive integers are arrivals. A zero serves the oldest waiting ticket. Drop an arrival when the line is full and ignore service on an empty line. Use a ring of capacity slots, where capacity is positive. Return each served ticket in order.

**Examples**

\`\`\`text
capacity = 2
events = [4, 5, 6, 0, 7, 0, 0]
Output = [4, 5, 7]
\`\`\`

\`\`\`text
capacity = 1
events = [0, 3, 4, 0]
Output = [3]
\`\`\``,t=[{args:[2,[4,5,6,0,7,0,0]],want:[4,5,7]},{args:[1,[0,3,4,0]],want:[3]}],n=[{title:"Serve a fixed-capacity circular line",intuition:"A front index identifies the oldest arrival and a size distinguishes empty from full even when the next insertion wraps to the same slot.",approach:"Reserve the slots and start with an empty line. For each event. Return all served tickets.",hints:["Can a new arrival overwrite the front of a full line?"],code:`function solve(capacity, events) {
    const slots = Array(capacity);
    let front = 0;
    let size = 0;
    const served = [];
    for (const ticket of events) {
        if (ticket === 0) {
            if (size > 0) {
                served.push(slots[front]);
                front = (front + 1) % capacity;
                size--;
            }
        } else if (size < capacity) {
            slots[(front + size) % capacity] = ticket;
            size++;
        }
    }
    return served;
}`,pythonCode:`def solve(capacity, events):
    slots = [0] * capacity
    front = 0
    size = 0
    served = []
    for ticket in events:
        if ticket == 0:
            if size > 0:
                served.append(slots[front])
                front = (front + 1) % capacity
                size -= 1
        elif size < capacity:
            slots[(front + size) % capacity] = ticket
            size += 1
    return served`,englishPseudocode:{javascript:`FUNCTION serve a fixed-capacity circular line
    Reserve the slots and start with an empty line
    For each event:
        On a service request with someone waiting, record the front ticket, advance the front around the ring and reduce the size
        On an arrival with room, place it immediately after the waiting tickets and increase the size
    Return all served tickets`,python:`FUNCTION serve a fixed-capacity circular line
    Reserve the slots and start with an empty line
    For each event:
        On a service request with someone waiting, record the front ticket, advance the front around the ring and reduce the size
        On an arrival with room, place it immediately after the waiting tickets and increase the size
    Return all served tickets`},walkthrough:`1. Capacity is 2. Arrivals 4 and 5 fill slots 0 and 1. Arrival 6 is dropped.
2. Serving returns 4 and moves the front to slot 1. Arrival 7 wraps around to free slot 0.
3. Two service requests return 5 then 7. The served tickets are [4,5,7].`,pythonWalkthrough:`1. Capacity is 2. Arrivals 4 and 5 fill slots 0 and 1. Arrival 6 is dropped.
2. Serving returns 4 and moves the front to slot 1. Arrival 7 wraps around to free slot 0.
3. Two service requests return 5 then 7. The served tickets are [4,5,7].`,explanation:"The occupied slots are consecutive in ring order. The first free slot is exactly size positions beyond the front whenever room exists.",timeComplexity:"O(E + C)",spaceComplexity:"O(E + C)",variables:{E:"number of events including possible served tickets",C:"capacity"},example:`capacity = 2
events = [4, 5, 6, 0, 7, 0, 0]
Output = [4, 5, 7]`}],i={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
