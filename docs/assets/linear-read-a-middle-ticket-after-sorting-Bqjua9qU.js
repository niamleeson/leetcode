const e="Sort an odd-sized nonempty list of integer ticket values. Return the value that has as many positions before it as after it. Tickets with equal values occupy separate positions.\n\n**Examples**\n\n```text\ntickets = [7, 1, 4]\nOutput = 4\n```\n\n```text\ntickets = [-5]\nOutput = -5\n```",t=[{title:"Read a middle ticket after sorting",intuition:"Sorting gives each copy a rank. In an odd-length list a single middle position separates equal-sized halves.",approach:"Order the tickets numerically and read the middle slot.",hints:["For five values, which zero-based slot has two positions on both sides?"],code:`function solve(tickets) {
    const ordered = tickets.slice().sort((a, b) => a - b);
    const mid = Math.floor(ordered.length / 2);
    return ordered[mid];
}`,pythonCode:`def solve(tickets):
    ordered = sorted(tickets)
    mid = len(ordered) // 2
    return ordered[mid]`,englishPseudocode:{javascript:`FUNCTION read a middle ticket after sorting
    Put the tickets into increasing order
    Find the slot with half the remaining tickets on each side
    Return the value in that slot`,python:`FUNCTION read a middle ticket after sorting
    Put the tickets into increasing order
    Find the slot with half the remaining tickets on each side
    Return the value in that slot`},walkthrough:`1. For [7, 1, 4], sorting gives [1, 4, 7].
2. The middle slot is 1, holding 4.
3. Return 4.`,pythonWalkthrough:`1. For [7, 1, 4], sorting gives [1, 4, 7].
2. The middle slot is 1, holding 4.
3. Return 4.`,explanation:"Rank counts slots, so duplicates occupy separate places even when they have equal values.",timeComplexity:"O(N log N)",spaceComplexity:"O(N)",variables:{N:"number of tickets"},example:`tickets = [7, 1, 4]
Output = 4`}],n=[{args:[[7,1,4]],want:4},{args:[[-5]],want:-5},{args:[[2,1,2]],want:2}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
