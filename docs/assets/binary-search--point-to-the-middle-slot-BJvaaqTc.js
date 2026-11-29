const t=`Given inclusive zero-based endpoints lo and hi, return the lower of the two middle slots. Assume lo is at most hi.

**Examples**

\`\`\`text
lo = 3
hi = 8
Output = 5
\`\`\`

\`\`\`text
lo = 7
hi = 7
Output = 7
\`\`\``,e=[{title:"Point to the middle slot",intuition:"Measuring from the first candidate keeps the midpoint inside the interval.",approach:"Start at the lower endpoint and travel half the distance toward the upper endpoint.",hints:["Count gaps between the endpoints."],code:`function solve(lo, hi) {
    return lo + (Math.floor((hi - lo) / (2)));
}`,pythonCode:`def solve(lo, hi):
    return lo + (hi - lo) // 2`,englishPseudocode:{javascript:`FUNCTION locate the middle slot
    Find the distance between the ends
    Move halfway across from the left, rounding down`,python:`FUNCTION locate the middle slot
    Find the distance between the ends
    Move halfway across from the left, rounding down`},walkthrough:`1. Slots 3 through 8 span five gaps.
2. Half of five gaps rounded down is two.
3. Walk two slots from 3 and return 5.`,pythonWalkthrough:`1. Slots 3 through 8 span five gaps.
2. Half of five gaps rounded down is two.
3. Walk two slots from 3 and return 5.`,explanation:"Odd gap counts put two slots around the center. Rounding downward consistently chooses the earlier one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lo = 3
hi = 8
Output = 5`}],n=[{args:[3,8],want:5},{args:[7,7],want:7}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
