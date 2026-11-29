const e=`Return one sorted row containing all values from two already-sorted integer lists. Compare only the first unused value in each row.

**Examples**

\`\`\`text
left = [1, 4]
right = [2, 4]
Output = [1, 2, 4, 4]
\`\`\`

\`\`\`text
left = []
right = [2]
Output = [2]
\`\`\``,t=[{title:"Merge two short sorted rows",intuition:"The smaller first unused value is the next value in the merged order.",approach:"Keep a position in each list. Emit the smaller candidate, then finish with the remainder of the other list.",hints:["When one row runs out, what is known about the other row?"],code:`function solve(left, right) {
    let i = 0, j = 0;
    const out = [];
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) out.push(left[i++]);
        else out.push(right[j++]);
    }
    while (i < left.length) out.push(left[i++]);
    while (j < right.length) out.push(right[j++]);
    return out;
}`,pythonCode:`def solve(left, right):
    i = j = 0
    out = []
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
    while i < len(left):
        out.append(left[i])
        i += 1
    while j < len(right):
        out.append(right[j])
        j += 1
    return out`,englishPseudocode:{javascript:`FUNCTION merge two short sorted rows
    Keep a front position in each input and an empty output
    While both rows still have a front value:
        Take the smaller front, choosing the left row on a tie
        Advance the row that supplied the value
    Append any values remaining in either row
    Return the merged row`,python:`FUNCTION merge two short sorted rows
    Keep a front position in each input and an empty output
    While both rows still have a front value:
        Take the smaller front, choosing the left row on a tie
        Advance the row that supplied the value
    Append any values remaining in either row
    Return the merged row`},walkthrough:`1. Merge [1, 4] and [2, 4].
2. Compare 1 and 2 and take 1.
3. Compare 4 and 2 and take 2.
4. Compare 4 and 4 and take the left 4.
5. Append the remaining right 4.
6. Return [1, 2, 4, 4].`,pythonWalkthrough:`1. Merge [1, 4] and [2, 4].
2. Compare 1 and 2 and take 1.
3. Compare 4 and 2 and take 2.
4. Compare 4 and 4 and take the left 4.
5. Append the remaining right 4.
6. Return [1, 2, 4, 4].`,explanation:"Only the row that supplied the last value can offer a new candidate.",timeComplexity:"O(N + M)",spaceComplexity:"O(N + M)",variables:{N:"length of the left row",M:"length of the right row"},example:`left = [1, 4]
right = [2, 4]
Output = [1, 2, 4, 4]`}],n=[{args:[[1,4],[2,4]],want:[1,2,4,4]},{args:[[],[2]],want:[2]},{args:[[],[]],want:[]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
