const e='Given a row of labels drawn only from A, B and C, return the longest consecutive stretch containing at most two different designs. Repeated copies of a design are allowed.\n\n**Examples**\n\n```text\nlabels = "ABAC"\nOutput = 3\n```\n\n```text\nlabels = "AAAA"\nOutput = 4\n```\n\n```text\nlabels = ""\nOutput = 0\n```',t=[{title:"Longest two-design streak",intuition:"Validity depends on how many different designs remain represented. Removing one copy may leave the design present.",approach:"Grow right and shrink left while a third design remains, maintaining each design’s live count.",hints:["A design leaves the set only when its count reaches zero."],code:`function solve(labels) {
    const counts = [0, 0, 0];
    let distinct = 0;
    let left = 0;
    let best = 0;
    for (let right = 0; right < labels.length; right++) {
        const design = "ABC".indexOf(labels[right]);
        if (counts[design] === 0) distinct++;
        counts[design]++;
        while (distinct > 2) {
            const outgoing = "ABC".indexOf(labels[left]);
            counts[outgoing]--;
            if (counts[outgoing] === 0) distinct--;
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,pythonCode:`def solve(labels):
    counts = [0,0,0]
    distinct = 0
    left = 0
    best = 0
    for right in range(len(labels)):
        design = "ABC".index(labels[right])
        if counts[design] == 0:
            distinct += 1
        counts[design] += 1
        while distinct > 2:
            outgoing = "ABC".index(labels[left])
            counts[outgoing] -= 1
            if counts[outgoing] == 0:
                distinct -= 1
            left += 1
        best = max(best,right-left+1)
    return best`,englishPseudocode:{javascript:`FUNCTION find the longest stretch with two designs
    Start with an empty stretch and zero counts
    When a design enters, count it as newly present only on its first live copy
    While three designs are present, remove labels from the left
    When a design loses its last copy, stop counting that design as present
    Compare each valid stretch with the best and return the best length`,python:`FUNCTION find the longest stretch with two designs
    Start with an empty stretch and zero counts
    When a design enters, count it as newly present only on its first live copy
    While three designs are present, remove labels from the left
    When a design loses its last copy, stop counting that design as present
    Compare each valid stretch with the best and return the best length`},walkthrough:`1. In ABAC, A, B, A form a valid length-three stretch.
2. Adding C introduces a third design. Removing the first A leaves another A; removing B finally restores validity.
3. The final AC has length two. Return the earlier best, 3.`,pythonWalkthrough:`1. In ABAC, A, B, A form a valid length-three stretch.
2. Adding C introduces a third design. Removing the first A leaves another A; removing B finally restores validity.
3. The final AC has length two. Return the earlier best, 3.`,explanation:"This changes the no-repeats rule into a limit on distinct designs. A repeated label can now increase the best length.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of labels; only three counts are stored."},example:`labels = "ABAC"
Output = 3`}],n=[{args:["ABAC"],want:3},{args:["AAAA"],want:4},{args:[""],want:0}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
