const t=`Start times are [1, 3, 5] and a job finishes at 4. After inspecting 3, identify which side still contains a compatible start. Repeat with finish time 3 and keep equality legal.

starts is a nonempty sorted list. Return inclusive bounds on the answer after exactly one midpoint check. The list length is an eligible insertion position.

**Examples**

\`\`\`text
starts = [1, 3, 5]
finish = 4
Output = [2, 3]
\`\`\`

\`\`\`text
starts = [1, 3, 5]
finish = 3
Output = [0, 1]
\`\`\``,i=[{title:"Rule out one half of a list",intuition:"The first compatible start has an insertion position from zero through the list length. After one midpoint check, the answer remains in a smaller inclusive range of positions.",approach:"Inspect the middle start time and identify which candidates can still fit.",hints:["Does equality already qualify as a compatible start?"],code:`function solve(starts, finish) {
    const mid = Math.floor(starts.length / 2);
    if (starts[mid] < finish) return [mid + 1, starts.length];
    return [0, mid];
}`,pythonCode:`def solve(starts, finish):
    mid = len(starts) // 2
    if starts[mid] < finish:
        return [mid + 1, len(starts)]
    return [0, mid]`,englishPseudocode:{javascript:`FUNCTION rule out one half of a list
    Inspect the middle start time
    If it is too early, retain only insertion positions after the middle
    Otherwise retain positions through the middle, since equality can be the answer
    Return the inclusive boundaries`,python:`FUNCTION rule out one half of a list
    Inspect the middle start time
    If it is too early, retain only insertion positions after the middle
    Otherwise retain positions through the middle, since equality can be the answer
    Return the inclusive boundaries`},walkthrough:`Starts [1, 3, 5], finish 4.
The midpoint index 1 starts at 3, which is too early.
The remaining possible insertion positions run from 2 through 3.
Return [2, 3].`,pythonWalkthrough:`Starts [1, 3, 5], finish 4.
The midpoint index 1 starts at 3, which is too early.
The remaining possible insertion positions run from 2 through 3.
Return [2, 3].`,explanation:"Sorted times make it safe to discard an entire side of the list in one comparison.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`starts = [1, 3, 5]
finish = 4
Output = [2, 3]`}],n=[{args:[[1,3,5],4],want:[2,3]},{args:[[1,3,5],3],want:[0,1]}],e={descriptionMarkdown:t,solutions:i,cases:n};export{n as cases,e as default,t as descriptionMarkdown,i as solutions};
