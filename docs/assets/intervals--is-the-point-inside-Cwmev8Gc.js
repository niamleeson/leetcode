const t=`A closed interval includes both ends. Decide whether point belongs to the interval from start to end.

**Examples**

\`\`\`text
start = 2
end = 5
point = 5
Output = true
\`\`\`

\`\`\`text
start = 2
end = 5
point = 6
Output = false
\`\`\``,e=[{title:"Is the point inside?",intuition:"Two endpoint checks establish membership.",approach:"Check that the point reaches the left end. Return whether it also stays within the right end.",hints:["Test points exactly at each endpoint."],code:`function solve(start, end, point) {
    return start <= point && point <= end;
}`,pythonCode:`def solve(start, end, point):
    return start <= point <= end`,englishPseudocode:{javascript:`FUNCTION Is the point inside?
    Check that the point reaches the left end.
    Return whether it also stays within the right end.`,python:`FUNCTION Is the point inside?
    Check that the point reaches the left end.
    Return whether it also stays within the right end.`},walkthrough:`For [2, 5], the point 5 is at least the left endpoint 2.
It equals the right endpoint 5, which is included. Return true.`,pythonWalkthrough:`For [2, 5], the point 5 is at least the left endpoint 2.
It equals the right endpoint 5, which is included. Return true.`,explanation:"Including equality on both sides accepts the whole closed interval.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`start = 2
end = 5
point = 5
Output = true`}],n=[{args:[2,5,5],want:!0},{args:[2,5,6],want:!1}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
