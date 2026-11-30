const t=`Make an output row with two halves of n empty slots each. Write value at position i in both halves. Leave all other slots empty (null in JavaScript and None in Python). Assume n ≥ 1 and 0 ≤ i < n.

**Examples**

\`\`\`text
n = 3
i = 1
value = 7
Output = [null, 7, null, null, 7, null]
\`\`\`

\`\`\`text
n = 1
i = 0
value = 5
Output = [5, 5]
\`\`\``,n=[{title:"Fill both copies of one slot",intuition:"Both halves use the same original slot number. The second half starts one whole row later.",hints:["Before you write anything, how many slots must the new row contain?"],approach:"Allocate both halves together. Write the given value into the two destinations you calculated in the previous exercise.",code:`function solve(n, i, value) {
    const out = Array(2 * n).fill(null);
    out[i] = value;
    out[n + i] = value;
    return out;
}`,pythonCode:`def solve(n, i, value):
    out = [None] * (2 * n)
    out[i] = value
    out[n + i] = value
    return out`,englishPseudocode:{javascript:`FUNCTION fill one slot in each half
    Reserve two equal empty halves
    Write the value at the given position in the first half
    Write it at the same position in the second half
    Return the row`,python:`FUNCTION fill one slot in each half
    Reserve two equal empty halves
    Write the value at the given position in the first half
    Write it at the same position in the second half
    Return the row`},walkthrough:"For n = 3, start with six empty slots. Write 7 in slot 1: [_, 7, _, _, _, _]. The second half starts at 3, so its slot 1 is global slot 4. Write 7 there: [_, 7, _, _, 7, _].",pythonWalkthrough:"For n = 3, start with six empty slots. Write 7 in slot 1: [_, 7, _, _, _, _]. The second half starts at 3, so its slot 1 is global slot 4. Write 7 there: [_, 7, _, _, 7, _].",explanation:"The two writes land in disjoint halves. Initializing all the empty slots accounts for the running time.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of slots in one half"},example:`n = 3
i = 1
value = 7
Output = [null, 7, null, null, 7, null]`}],e=[{args:[3,1,7],want:[null,7,null,null,7,null]},{args:[1,0,5],want:[5,5]},{args:[2,1,0],want:[null,0,null,0]}],l={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,l as default,t as descriptionMarkdown,n as solutions};
