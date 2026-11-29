const e=`The busy list contains distinct rooms as [end, room] pairs sorted by end time. No room is initially available. At time t, return the smallest number of any room that has become available, or −1 if every room is still busy.

**Examples**

\`\`\`text
busy = [[2, 3], [4, 1], [7, 0]]
t = 5
Output = 1
\`\`\`

\`\`\`text
busy = [[6, 1]]
t = 5
Output = -1
\`\`\`

\`\`\`text
busy = [[5, 4]]
t = 5
Output = 4
\`\`\``,t=[{title:"Release every ready room",intuition:"Once rooms are free, the priority changes from earliest release to smallest available room number.",approach:"Examine every finish up to the start, then select the lowest room number among that group.",hints:["Can a room that finishes later than the first released room still get the booking?"],code:`function solve(busy, t) {
    let room = -1;
    for (const [end, id] of busy) {
        if (end > t) break;
        if (room === -1 || id < room) room = id;
    }
    return room;
}`,pythonCode:`def solve(busy, t):
    room = -1
    for end, roomId in busy:
        if end > t:
            break
        if room == -1 or roomId < room:
            room = roomId
    return room`,englishPseudocode:{javascript:`FUNCTION Release every ready room
    Start without an available room.
    Read busy rooms in release order:
        Stop at the first finish after the meeting time.
        Remember the smallest room number among the rooms released so far.
    Return that number or the missing marker.`,python:`FUNCTION Release every ready room
    Start without an available room.
    Read busy rooms in release order:
        Stop at the first finish after the meeting time.
        Remember the smallest room number among the rooms released so far.
    Return that number or the missing marker.`},walkthrough:`At t = 5 the busy list is [[2, 3], [4, 1], [7, 0]].
Room 3 is ready first. Room 1 is also ready, and has the smaller number.
Room 0 is still busy. Return 1.`,pythonWalkthrough:`At t = 5 the busy list is [[2, 3], [4, 1], [7, 0]].
Room 3 is ready first. Room 1 is also ready, and has the smaller number.
Room 0 is still busy. Return 1.`,explanation:"During repeated scheduling the two heaps implement exactly these priorities. Every room finishing by the requested start moves into the available heap before the next assignment.",timeComplexity:"O(R)",spaceComplexity:"O(1)",variables:{R:"Number of busy-room entries."},example:`busy = [[2, 3], [4, 1], [7, 0]]
t = 5
Output = 1`}],o=[{args:[[[2,3],[4,1],[7,0]],5],want:1},{args:[[[6,1]],5],want:-1},{args:[[[5,4]],5],want:4}],r={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,r as default,e as descriptionMarkdown,t as solutions};
