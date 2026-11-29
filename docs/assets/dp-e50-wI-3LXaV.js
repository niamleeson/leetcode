const e=`Keep the surviving positions in decreasing order of score. Remove expired positions from the front and dominated positions from the back as the window moves.

maxJump is at least one. Return the same per-position scores as the direct scan, permitting jumps of one through maxJump positions.

**Examples**

\`\`\`text
values = [4, -2, 3, -1, 5]
maxJump = 3
Output = [4, 2, 7, 6, 12]
\`\`\`

\`\`\`text
values = [5, -9, -8, 1]
maxJump = 1
Output = [5, -4, -12, -11]
\`\`\`

\`\`\`text
values = []
maxJump = 3
Output = []
\`\`\``,n=[{title:"Maintain the best legal jump",intuition:"Keep only positions that can still beat a newer one. The surviving scores decrease from the front, so after removing old positions the front is the best legal predecessor.",approach:"Keep candidate indices in a queue ordered by descending path score. Drop expired entries from the front and dominated entries from the back at every new landing.",hints:["A candidate may disappear because it expires or because a more recent score dominates it."],code:`function solve(values, maxJump) {
    if (!values.length) return [];
    const best = [values[0]];
    const queue = [0];
    let front = 0;
    for (let i = 1; i < values.length; i++) {
        while (queue[front] < i - maxJump) front++;
        best.push(values[i] + best[queue[front]]);
        while (queue.length > front && best[queue[queue.length - 1]] <= best[i]) {
            queue.pop();
        }
        queue.push(i);
    }
    return best;
}`,pythonCode:`def solve(values, maxJump):
    from collections import deque
    if not values:
        return []
    best = [values[0]]
    queue = deque([0])
    for i in range(1, len(values)):
        while queue[0] < i - maxJump:
            queue.popleft()
        best.append(values[i] + best[queue[0]])
        while queue and best[queue[-1]] <= best[i]:
            queue.pop()
        queue.append(i)
    return best`,englishPseudocode:{javascript:`FUNCTION maintain the best legal jump
    Begin with the first position as the only candidate and record its score
    For each later position:
        Remove candidates at the front that are too far away to jump here
        Add this landing’s value to the best surviving predecessor at the front
        Remove candidates from the back while the new position is at least as good
        Put the new position at the back
    Return all recorded landing scores`,python:`FUNCTION maintain the best legal jump
    Begin with the first position as the only candidate and record its score
    For each later position:
        Remove candidates at the front that are too far away to jump here
        Add this landing’s value to the best surviving predecessor at the front
        Remove candidates from the back while the new position is at least as good
        Put the new position at the back
    Return all recorded landing scores`},walkthrough:`Values [4,-2,3,-1,5], jump limit 3.
Start queue [0:4].
At 1, use 4 to earn 2; queue [0:4,1:2].
At 2, earn 7; remove 1 and 0 as dominated, giving [2:7].
At 3, earn 6; keep [2:7,3:6].
At 4, earn 12; remove 3 and 2 and retain [4:12].
Return [4,2,7,6,12].`,pythonWalkthrough:`Values [4,-2,3,-1,5], jump limit 3.
Start queue [0:4].
At 1, use 4 to earn 2; queue [0:4,1:2].
At 2, earn 7; remove 1 and 0 as dominated, giving [2:7].
At 3, earn 6; keep [2:7,3:6].
At 4, earn 12; remove 3 and 2 and retain [4:12].
Return [4,2,7,6,12].`,explanation:"Index order increases along the queue, so expired candidates form a prefix. Score order decreases, so the first live index is the best predecessor. Each index is inserted once and can be removed only once.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of positions; each position enters once and leaves at most once, and all scores are returned"},example:`values = [4, -2, 3, -1, 5]
maxJump = 3
Output = [4, 2, 7, 6, 12]`}],t=[{args:[[4,-2,3,-1,5],3],want:[4,2,7,6,12]},{args:[[5,-9,-8,1],1],want:[5,-4,-12,-11]},{args:[[],3],want:[]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
