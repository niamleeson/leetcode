const e=`Room i is first free at times[i]. At a given start, choose the smallest available room index, or −1 if every room is still busy.

**Examples**

\`\`\`text
times = [8, 4, 1]
start = 5
Output = 1
\`\`\`

\`\`\`text
times = [8, 7]
start = 6
Output = -1
\`\`\``,t=[{title:"Pick the lowest available room",intuition:"Examining rooms in index order settles ties immediately.",approach:"Visit the rooms from lowest index upward. If none qualifies, report that a delay is necessary.",hints:["Among free rooms the room number decides."],code:`function solve(times, start) {
    for (let i = 0; i < times.length; i++) {
        if (times[i] <= start) return i;
    }
    return -1;
}`,pythonCode:`def solve(times, start):
    for i, free in enumerate(times):
        if free <= start:
            return i
    return -1`,englishPseudocode:{javascript:`FUNCTION Pick the lowest available room
    Visit the rooms from lowest index upward.
        Return the first that is free by the requested start.
    If none qualifies, report that a delay is necessary.`,python:`FUNCTION Pick the lowest available room
    Visit the rooms from lowest index upward.
        Return the first that is free by the requested start.
    If none qualifies, report that a delay is necessary.`},walkthrough:`Free times [8, 4, 1], start 5.
Room 0 is busy. Room 1 is free, so choose 1 even though room 2 was free earlier.`,pythonWalkthrough:`Free times [8, 4, 1], start 5.
Room 0 is busy. Room 1 is free, so choose 1 even though room 2 was free earlier.`,explanation:"A separate collection ordered by room number lets the complete scheduler implement this same choice efficiently.",timeComplexity:"O(R)",spaceComplexity:"O(1)",variables:{R:"Number of rooms."},example:`times = [8, 4, 1]
start = 5
Output = 1`}],s=[{args:[[8,4,1],5],want:1},{args:[[8,7],6],want:-1}],o={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,o as default,e as descriptionMarkdown,t as solutions};
