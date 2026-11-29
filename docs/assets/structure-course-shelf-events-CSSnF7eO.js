const e=`Four shelves have integer counts. An event ["add", i, delta] changes the count on shelf i. An event ["sum", left, right] asks for the total on that inclusive section. Shelf positions are zero through three. Use the section summaries of a tiny segment tree to answer all sum events in order.

**Examples**

\`\`\`text
counts = [1, 2, 3, 4]
events = [["sum", 0, 1], ["add", 1, 2], ["sum", 1, 2]]
Output = [3, 7]
\`\`\`

\`\`\`text
counts = [0, 0, 0, 0]
events = []
Output = []
\`\`\``,t=[{title:"Update shelves and answer section totals",intuition:"An update changes exactly the ancestors covering its leaf. A query combines disjoint tree pieces that fit wholly inside its section.",hints:["When the left boundary is a right child, why can you use that child but not its parent?"],approach:"Build a four-leaf tree, propagate each change upward, and answer ranges by peeling off unpaired boundary nodes.",explanation:"After taking unpaired boundaries, the remaining nodes form whole sibling pairs. Replacing those pairs with parents preserves their total.",code:`function solve(counts, events) {
    const tree = Array(8).fill(0);
    for (let i = 0; i < 4; i++) tree[i + 4] = counts[i];
    for (let i = 3; i > 0; i--) tree[i] = tree[2 * i] + tree[2 * i + 1];
    const answer = [];
    for (const [op, a, b] of events) {
        if (op === "add") {
            for (let i = a + 4; i >= 1; i = Math.floor(i / 2)) tree[i] += b;
        } else {
            let total = 0, left = 4 + a, right = 4 + b;
            while (left <= right) {
                if (left % 2 === 1) total += tree[left++];
                if (right % 2 === 0) total += tree[right--];
                left = Math.floor(left / 2);
                right = Math.floor(right / 2);
            }
            answer.push(total);
        }
    }
    return answer;
}`,pythonCode:`def solve(counts, events):
    tree = [0] * 4 + counts[:]
    for i in range(3, 0, -1):
        tree[i] = tree[2 * i] + tree[2 * i + 1]
    answer = []
    for op, a, b in events:
        if op == "add":
            i = a + 4
            while i:
                tree[i] += b
                i //= 2
        else:
            total, left, right = 0, a + 4, b + 4
            while left <= right:
                if left % 2:
                    total += tree[left]
                    left += 1
                if right % 2 == 0:
                    total += tree[right]
                    right -= 1
                left //= 2
                right //= 2
            answer.append(total)
    return answer`,englishPseudocode:{javascript:`FUNCTION update shelves and answer section totals
    Store one count in each leaf and combine neighboring totals into parents
    For an addition, increase the affected leaf and each ancestor
    For a section query:
        Take any boundary piece whose sibling lies outside the section
        Move the remaining interval one level up and repeat
        Record the sum of the selected pieces
    Return the query results in order`,python:`FUNCTION update shelves and answer section totals
    Store one count in each leaf and combine neighboring totals into parents
    For an addition, increase the affected leaf and each ancestor
    For a section query:
        Take any boundary piece whose sibling lies outside the section
        Move the remaining interval one level up and repeat
        Record the sum of the selected pieces
    Return the query results in order`},walkthrough:"Start with [1,2,3,4], pair totals 3 and 7, whole total 10. Summing shelves 0 through 1 takes their pair total 3. Add 2 to shelf 1: its count becomes 4, its pair 5, the whole 12. Summing shelves 1 through 2 takes leaves 4 and 3, giving 7. Return [3,7].",pythonWalkthrough:"Start with [1,2,3,4], pair totals 3 and 7, whole total 10. Summing shelves 0 through 1 takes their pair total 3. Add 2 to shelf 1: its count becomes 4, its pair 5, the whole 12. Summing shelves 1 through 2 takes leaves 4 and 3, giving 7. Return [3,7].",timeComplexity:"O(Q + 1)",spaceComplexity:"O(Q + 1)",variables:{Q:"number of events; a four-shelf tree has fixed height and results contain at most Q sums"},example:`counts = [1, 2, 3, 4]
events = [["sum", 0, 1], ["add", 1, 2], ["sum", 1, 2]]
Output = [3, 7]`}],n=[{args:[[1,2,3,4],[["sum",0,1],["add",1,2],["sum",1,2]]],want:[3,7]},{args:[[0,0,0,0],[]],want:[]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
