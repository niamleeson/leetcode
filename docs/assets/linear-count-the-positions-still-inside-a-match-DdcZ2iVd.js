const n=`A known matching stretch ends at inclusive index end. pos is any nonnegative index. Return how many positions starting at pos are still covered, or zero if pos is past the end. Assume pos is at or after the stretch start.

**Examples**

\`\`\`text
end = 5
pos = 4
Output = 2
\`\`\`

\`\`\`text
end = 5
pos = 6
Output = 0
\`\`\``,t=[{title:"Count the positions still inside a match",intuition:"The endpoint itself is part of the match.",approach:"If the start has passed the end, return zero. Otherwise count both endpoints.",hints:["How many positions remain when pos is exactly end?"],code:`function solve(end, pos) {
    if (pos > end) return 0;
    return end - pos + 1;
}`,pythonCode:`def solve(end, pos):
    if pos > end:
        return 0
    return end - pos + 1`,englishPseudocode:{javascript:`FUNCTION count the positions still inside a match
    If the chosen position is after the match, return zero
    Count positions from there through the final matching position, including both
    Return that count`,python:`FUNCTION count the positions still inside a match
    If the chosen position is after the match, return zero
    Count positions from there through the final matching position, including both
    Return that count`},walkthrough:`1. With end 5 and pos 4, positions 4 and 5 remain.
2. Return 2.`,pythonWalkthrough:`1. With end 5 and pos 4, positions 4 and 5 remain.
2. Return 2.`,explanation:"This is the cap on how many letters can be reused inside an already verified match.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`end = 5
pos = 4
Output = 2`}],e=[{args:[5,4],want:2},{args:[5,6],want:0},{args:[0,0],want:1}],o={descriptionMarkdown:n,solutions:t,cases:e};export{e as cases,o as default,n as descriptionMarkdown,t as solutions};
