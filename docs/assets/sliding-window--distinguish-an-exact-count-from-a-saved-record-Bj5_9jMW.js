const e=`A window currently contains just one tracked letter type repeated count times along with other letters. Its frequency record previously reached record, including this current count. Remove one copy of the tracked letter and return [its new count,the historical record]. Assume count is positive.

**Examples**

\`\`\`text
count = 3
record = 3
Output = [2, 3]
\`\`\`

\`\`\`text
count = 2
record = 4
Output = [1, 4]
\`\`\``,t=[{title:"Distinguish an exact count from a saved record",intuition:"A historical maximum describes an earlier achievement. It need not equal any current frequency.",approach:"Update only the live count when a left-edge removal occurs.",hints:["Which quantity answers “right now”, and which answers “at any earlier step”?"],code:`function solve(count, record) {
    return [count - 1, record];
}`,pythonCode:`def solve(count, record):
    return [count-1,record]`,englishPseudocode:{javascript:`FUNCTION remove one occurrence without erasing history
    Reduce the live count of this letter by one
    Preserve the largest frequency seen earlier
    Return both quantities`,python:`FUNCTION remove one occurrence without erasing history
    Reduce the live count of this letter by one
    Preserve the largest frequency seen earlier
    Return both quantities`},walkthrough:`1. The tracked letter appears three times and the record is 3.
2. Removing one copy leaves two current occurrences.
3. The earlier observation still happened. Return [2,3].`,pythonWalkthrough:`1. The tracked letter appears three times and the record is 3.
2. Removing one copy leaves two current occurrences.
3. The earlier observation still happened. Return [2,3].`,explanation:"The optimized replacement search retains the record specifically to track if a longer feasible length can be achieved.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`count = 3
record = 3
Output = [2, 3]`}],n=[{args:[3,3],want:[2,3]},{args:[2,4],want:[1,4]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
