const e=`A prefix allows every count of unmatched opens from low to high. Read a single star that can be empty, open, or close. Return the new smallest and largest legal counts.

**Examples**

\`\`\`text
low = 0
high = 2
Output = [0, 3]
\`\`\`

\`\`\`text
low = 2
high = 4
Output = [1, 5]
\`\`\``,t=[{title:"Update a wildcard balance range",intuition:"The star extends the feasible range in both directions, but a prefix cannot owe an opening bracket.",approach:"For the smallest count, use a close if one can be matched. Return the two limits.",hints:["The empty interpretation keeps all old counts possible."],code:`function solve(low, high) {
    return [Math.max(0, low - 1), high + 1];
}`,pythonCode:`def solve(low, high):
    return [max(0, low - 1), high + 1]`,englishPseudocode:{javascript:`FUNCTION Update a wildcard balance range
    For the smallest count, use a close if one can be matched.
    For the largest count, use an open.
    Return the two limits.`,python:`FUNCTION Update a wildcard balance range
    For the smallest count, use a close if one can be matched.
    For the largest count, use an open.
    Return the two limits.`},walkthrough:`From [0, 2], interpreting the star as a close cannot lower the minimum below zero.
As an open it increases the maximum to 3. The new range is [0, 3].`,pythonWalkthrough:`From [0, 2], interpreting the star as a close cannot lower the minimum below zero.
As an open it increases the maximum to 3. The new range is [0, 3].`,explanation:"With the empty interpretation, the updated reachable counts have no gaps, so two endpoints suffice.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`low = 0
high = 2
Output = [0, 3]`}],n=[{args:[0,2],want:[0,3]},{args:[2,4],want:[1,5]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
