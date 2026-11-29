const e=`A value just popped from the highest frequency bucket had frequency f. Given how many entries still occupy that bucket after the pop, return [new frequency of the popped value,new maximum frequency]. Zero means the structure is empty.

**Examples**

\`\`\`text
f = 3
remaining = 0
Output = [2, 2]
\`\`\`

\`\`\`text
f = 3
remaining = 1
Output = [2, 3]
\`\`\`

\`\`\`text
f = 1
remaining = 0
Output = [0, 0]
\`\`\``,n=[{title:"Adjust the maximum frequency after one pop",intuition:"A pop always changes the selected key. The global maximum changes only when no key remains at that level.",approach:"Subtract one locally, then inspect the highest bucket to decide whether to lower the maximum.",hints:["Two different counters can change by different amounts."],code:`function solve(f, remaining) {
    let newCount = f - 1;
    if (remaining === 0) {
        return [newCount, f - 1];
    }
    return [newCount, f];
}`,pythonCode:`def solve(f, remaining):
    newCount = f-1
    if remaining == 0:
        return [newCount,f-1]
    return [newCount,f]`,englishPseudocode:{javascript:`FUNCTION update a frequency-stack pop
    Reduce the returned key’s own frequency by one
    If the old highest bucket is empty, lower the global maximum by one
    Otherwise leave the global maximum alone
    Return both counts`,python:`FUNCTION update a frequency-stack pop
    Reduce the returned key’s own frequency by one
    If the old highest bucket is empty, lower the global maximum by one
    Otherwise leave the global maximum alone
    Return both counts`},walkthrough:`1. One key is popped from frequency 3 and no entry remains in bucket 3.
2. The popped key now has frequency 2, guaranteeing a frequency-2 entry is available.
3. Return [2,2]. If another key remained at frequency 3, the result would instead be [2,3].`,pythonWalkthrough:`1. One key is popped from frequency 3 and no entry remains in bucket 3.
2. The popped key now has frequency 2, guaranteeing a frequency-2 entry is available.
3. Return [2,2]. If another key remained at frequency 3, the result would instead be [2,3].`,explanation:"The lower bucket already records earlier pushes, so a pop does not insert another copy into it.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`f = 3
remaining = 0
Output = [2, 2]`}],t=[{args:[3,0],want:[2,2]},{args:[3,1],want:[2,3]},{args:[1,0],want:[0,0]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
