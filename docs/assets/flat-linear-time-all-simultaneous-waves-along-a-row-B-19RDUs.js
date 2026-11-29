const e="In a row, zero means empty, one means fresh and two means rotten. Every minute, all rotten cells spread to adjacent fresh cells. Return the first minute when none remain fresh, or -1 if any are unreachable.\n\n**Examples**\n\n```text\ncells = [2, 1, 1, 1, 2]\nOutput = 2\n```\n\n```text\ncells = [2, 0, 1]\nOutput = -1\n```",n=[{args:[[2,1,1,1,2]],want:2},{args:[[2,0,1]],want:-1}],t=[{title:"Time all simultaneous waves along a row",intuition:"All initially rotten cells start at time zero. The earliest wave to reach a fresh cell fixes its infection time.",approach:"Collect all initially rotten positions at minute zero and count fresh cells. While a wave position remains in the queue. If any fresh cells remain, report that the spread cannot finish. Otherwise return the last infection time, or zero when no spread was needed.",hints:["Why must every starting source enter the queue before minute one?"],code:`function solve(cells) {
    let queue = [];
    let fresh = 0;
    for (let i = 0; i < cells.length; i++) {
        if ((cells[i] === 2)) {
            queue.push([i, 0]);
        } else {
            if ((cells[i] === 1)) {
                fresh += 1;
            }
        }
    }
    let front = 0;
    let last = 0;
    while ((front < queue.length)) {
        let [i, minute] = queue[front];
        front += 1;
        for (const j of [(i - 1), (i + 1)]) {
            if (((0 <= j && j < cells.length) && (cells[j] === 1))) {
                cells[j] = 2;
                fresh -= 1;
                last = (minute + 1);
                queue.push([j, last]);
            }
        }
    }
    if (fresh) {
        return -1;
    }
    return last;
}`,pythonCode:`def solve(cells):
    queue = []
    fresh = 0
    for i in range(len(cells)):
        if cells[i] == 2:
            queue.append([i, 0])
        elif cells[i] == 1:
            fresh += 1
    front = 0
    last = 0
    while front < len(queue):
        i, minute = queue[front]
        front += 1
        for j in [i - 1, i + 1]:
            if 0 <= j < len(cells) and cells[j] == 1:
                cells[j] = 2
                fresh -= 1
                last = minute + 1
                queue.append([j, last])
    if fresh:
        return -1
    return last`,englishPseudocode:{javascript:`FUNCTION time all simultaneous waves along a row
    Collect all initially rotten positions at minute zero and count fresh cells
    While a wave position remains in the queue:
        Inspect both adjacent positions
        For each fresh neighbor, mark it rotten, save the next minute and enqueue it
    If any fresh cells remain, report that the spread cannot finish
    Otherwise return the last infection time, or zero when no spread was needed`,python:`FUNCTION time all simultaneous waves along a row
    Collect all initially rotten positions at minute zero and count fresh cells
    While a wave position remains in the queue:
        Inspect both adjacent positions
        For each fresh neighbor, mark it rotten, save the next minute and enqueue it
    If any fresh cells remain, report that the spread cannot finish
    Otherwise return the last infection time, or zero when no spread was needed`},walkthrough:`1. For [2,1,1,1,2], enqueue both ends at minute zero; three cells are fresh.
2. Processing the ends infects positions 1 and 3 at minute one. Each is marked before it enters the queue.
3. Position 1 reaches position 2 at minute two. When 3 is processed the center is already infected.
4. No fresh cells remain. Return 2.`,pythonWalkthrough:`1. For [2,1,1,1,2], enqueue both ends at minute zero; three cells are fresh.
2. Processing the ends infects positions 1 and 3 at minute one. Each is marked before it enters the queue.
3. Position 1 reaches position 2 at minute two. When 3 is processed the center is already infected.
4. No fresh cells remain. Return 2.`,explanation:"First discovery gives the earliest possible wave time. Empty cells block propagation and any unvisited fresh cell makes completion impossible.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of cells"},example:`cells = [2, 1, 1, 1, 2]
Output = 2`}],s={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
