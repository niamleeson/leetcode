const e=`A first-in, first-out line has positive capacity cap. A command [value] adds an integer only when space is available. A command [] removes and reports the oldest value or null if empty. Return the reported values. Use a fixed-size circular array.

**Examples**

\`\`\`text
cap = 2
commands = [[5], [7], [], [8], [], [], []]
Output = [5, 7, 8, null]
\`\`\`

\`\`\`text
cap = 1
commands = [[2], [3], []]
Output = [2]
\`\`\``,n=[{title:"Serve a line through repeated wraparound",intuition:"The size disambiguates a ring whose front and next insertion slot coincide.",approach:"Reserve a fixed row of slots and remember where the line begins and how many slots are occupied. On each arrival with room, put it immediately after the line, wrapping if needed. On service, report the front and advance it one slot around the ring. If the line is empty, report a missing value. Return the service results.",hints:["The size disambiguates a ring whose front and next insertion slot coincide."],code:`function solve(cap, commands) {
    const slots = Array(cap);
    let front = 0, size = 0;
    const served = [];
    for (const cmd of commands) {
        if (cmd.length) {
            if (size < cap) {
                slots[(front + size) % cap] = cmd[0];
                size++;
            }
        } else if (size) {
            served.push(slots[front]);
            front = (front + 1) % cap;
            size--;
        } else served.push(null);
    }
    return served;
}`,pythonCode:`def solve(cap, commands):
    slots = [None] * cap
    front = size = 0
    served = []
    for cmd in commands:
        if cmd:
            if size < cap:
                slots[(front + size) % cap] = cmd[0]
                size += 1
        elif size:
            served.append(slots[front])
            front = (front + 1) % cap
            size -= 1
        else:
            served.append(None)
    return served`,englishPseudocode:{javascript:`FUNCTION Serve a line through repeated wraparound
    Reserve a fixed row of slots and remember where the line begins and how many slots are occupied.
    On each arrival with room, put it immediately after the line, wrapping if needed.
    On service, report the front and advance it one slot around the ring.
        If the line is empty, report a missing value.
    Return the service results.`,python:`FUNCTION Serve a line through repeated wraparound
    Reserve a fixed row of slots and remember where the line begins and how many slots are occupied.
    On each arrival with room, put it immediately after the line, wrapping if needed.
    On service, report the front and advance it one slot around the ring.
        If the line is empty, report a missing value.
    Return the service results.`},walkthrough:`1. With two slots, add 5 and 7. Service takes 5 and advances the front.
2. Add 8 in the reclaimed first slot.
3. Services now take 7, then 8, then null.`,pythonWalkthrough:`1. With two slots, add 5 and 7. Service takes 5 and advances the front.
2. Add 8 in the reclaimed first slot.
3. Services now take 7, then 8, then null.`,explanation:"The occupied slots always form a consecutive run around the ring, beginning at front. Adding after that run and removing from its beginning preserves FIFO order.",timeComplexity:"O(N + C)",spaceComplexity:"O(N + C)",variables:{N:"number of commands",C:"queue capacity"},example:`cap = 2
commands = [[5], [7], [], [8], [], [], []]
Output = [5, 7, 8, null]`}],t=[{args:[2,[[5],[7],[],[8],[],[],[]]],want:[5,7,8,null]},{args:[1,[[2],[3],[]]],want:[2]},{args:[2,[[],[],[1],[],[],[],[1],[4],[3],[],[4],[4]]],want:[null,null,1,null,null,1]},{args:[3,[[4],[],[],[],[0],[3],[4],[],[0],[3],[4],[4]]],want:[4,null,null,0]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
