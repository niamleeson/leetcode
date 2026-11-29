const e=`lo and hi are the smallest and largest readings seen so far, with lo at most hi. Add one new reading and return the new smallest and largest values.

**Examples**

\`\`\`text
lo = 2
hi = 6
value = 9
Output = [2, 9]
\`\`\`

\`\`\`text
lo = 2
hi = 6
value = -1
Output = [-1, 6]
\`\`\``,n=[{title:"Update the endpoints of a range",intuition:"One additional reading can extend the range at either end or leave both ends alone.",approach:"Compare the new value with the stored minimum and maximum separately.",hints:["What changes if the new reading lies inside the old range?"],code:`function solve(lo, hi, value) {
    return [Math.min(lo, value), Math.max(hi, value)];
}`,pythonCode:`def solve(lo, hi, value):
    return [min(lo, value), max(hi, value)]`,englishPseudocode:{javascript:`FUNCTION update the endpoints of a range
    Keep the smaller of the old minimum and the new reading
    Keep the larger of the old maximum and the new reading
    Return both endpoints`,python:`FUNCTION update the endpoints of a range
    Keep the smaller of the old minimum and the new reading
    Keep the larger of the old maximum and the new reading
    Return both endpoints`},walkthrough:`1. Add 9 to the known range [2, 6].
2. The minimum stays 2, while 9 becomes the maximum.
3. Return [2, 9].`,pythonWalkthrough:`1. Add 9 to the known range [2, 6].
2. The minimum stays 2, while 9 becomes the maximum.
3. Return [2, 9].`,explanation:"The previously examined values already lie between the old endpoints.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lo = 2
hi = 6
value = 9
Output = [2, 9]`}],t=[{args:[2,6,9],want:[2,9]},{args:[2,6,-1],want:[-1,6]},{args:[2,6,3],want:[2,6]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
