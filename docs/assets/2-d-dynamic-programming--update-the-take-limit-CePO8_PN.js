const e=`In a pile game the move limit is twice M, or the number remaining when fewer are left. After a legal move taking x piles, return the maximum number the next player may take. M becomes the larger of its old value and x.

**Examples**

\`\`\`text
m = 2
remaining = 10
x = 3
Output = 6
\`\`\`

\`\`\`text
m = 1
remaining = 3
x = 2
Output = 1
\`\`\``,t=[{title:"Update the take limit",intuition:"The move changes both the number of remaining piles and the limit on the next move.",approach:"Raise the limit parameter if this move exceeds it. Return the smaller of that count and twice the new parameter.",hints:["Keep M distinct from the number of piles actually available."],code:`function solve(m, remaining, x) {
    const nextM = Math.max(m, x);
    return Math.min(remaining - x, 2 * nextM);
}`,pythonCode:`def solve(m, remaining, x):
    nextM = max(m, x)
    return min(remaining - x, 2 * nextM)`,englishPseudocode:{javascript:`FUNCTION Update the take limit
    Raise the limit parameter if this move exceeds it.
    Count how many piles remain.
    Return the smaller of that count and twice the new parameter.`,python:`FUNCTION Update the take limit
    Raise the limit parameter if this move exceeds it.
    Count how many piles remain.
    Return the smaller of that count and twice the new parameter.`},walkthrough:`With M = 2, ten piles remain and three are taken.
The new M is 3 and seven piles remain. The next player can take at most 6.`,pythonWalkthrough:`With M = 2, ten piles remain and three are taken.
The new M is 3 and seven piles remain. The next player can take at most 6.`,explanation:"Two states with the same starting pile can have different legal moves when their values of M differ.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`m = 2
remaining = 10
x = 3
Output = 6`}],n=[{args:[2,10,3],want:6},{args:[1,3,2],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
