const e=`Each nonempty timeline lists timestamps from newest to oldest. Given a cursor for each timeline, return [timeline ID,new cursors] after reading the newest available timestamp. Timelines may be exhausted; return ID -1 if all are exhausted. Break ties by smaller timeline ID.

**Examples**

\`\`\`text
feeds = [[9, 6], [10, 4]]
cursors = [0, 0]
Output = [1, [0, 1]]
\`\`\`

\`\`\`text
feeds = [[4], []]
cursors = [1, 0]
Output = [-1, [1, 0]]
\`\`\``,n=[{title:"Advance the winning feed only",intuition:"Every later post in a timeline is at least as old as its exposed post.",approach:"Scan the exposed posts, then move the cursor of the newest one.",hints:["Only the timeline that supplied a post needs a replacement candidate."],code:`function solve(feeds, cursors) {
    let best = -1;
    for (let i = 0; i < feeds.length; i++) {
        if (cursors[i] === feeds[i].length) {
            continue;
        }
        if (best === -1 || feeds[i][cursors[i]] > feeds[best][cursors[best]]) {
            best = i;
        }
    }
    if (best !== -1) {
        cursors[best] += 1;
    }
    return [best, cursors];
}`,pythonCode:`def solve(feeds, cursors):
    best = -1
    for i in range(len(feeds)):
        if cursors[i] == len(feeds[i]):
            continue
        if best == -1 or feeds[i][cursors[i]] > feeds[best][cursors[best]]:
            best = i
    if best != -1:
        cursors[best] += 1
    return [best,cursors]`,englishPseudocode:{javascript:`FUNCTION merge one feed entry
    Inspect the current unread post of every active timeline
    Keep the newest exposed timestamp
    If a winner exists, advance just its cursor
    Return the winning timeline and all cursors`,python:`FUNCTION merge one feed entry
    Inspect the current unread post of every active timeline
    Keep the newest exposed timestamp
    If a winner exists, advance just its cursor
    Return the winning timeline and all cursors`},walkthrough:`1. Feeds [9,6] and [10,4] both start at cursor 0.
2. Timestamp 10 wins over 9, so advance only timeline 1.
3. Return [1,[0,1]].`,pythonWalkthrough:`1. Feeds [9,6] and [10,4] both start at cursor 0.
2. Timestamp 10 wins over 9, so advance only timeline 1.
3. Return [1,[0,1]].`,explanation:"A production k-way merge keeps just those exposed posts in a heap and stops once the requested number of feed entries is collected.",timeComplexity:"O(K)",spaceComplexity:"O(1)",variables:{K:"Number of timelines."},example:`feeds = [[9, 6], [10, 4]]
cursors = [0, 0]
Output = [1, [0, 1]]`}],t=[{args:[[[9,6],[10,4]],[0,0]],want:[1,[0,1]]},{args:[[[4],[]],[1,0]],want:[-1,[1,0]]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
