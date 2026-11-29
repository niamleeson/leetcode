const t=`Jobs start at 1, 2, 4, and 6 in that order. The first ends at 4. Scan for the first later job it can precede. Return the end-of-list position if none fits.

starts is sorted. job is the zero-based index of the current job. finish is its end time.

**Examples**

\`\`\`text
starts = [1, 2, 4, 6]
job = 0
finish = 4
Output = 2
\`\`\`

\`\`\`text
starts = [1, 2, 4, 6]
job = 2
finish = 8
Output = 4
\`\`\``,e=[{title:"Find the next available job",intuition:"Since starts are sorted, the first later job that begins at or after the finish is the earliest compatible successor.",approach:"Visit later jobs in start-time order and stop at the first compatible one.",hints:["Inspect only the jobs after the current one."],code:`function solve(starts, job, finish) {
    let i = job + 1;
    while (i < starts.length && starts[i] < finish) {
        i++;
    }
    return i;
}`,pythonCode:`def solve(starts, job, finish):
    i = job + 1
    while i < len(starts) and starts[i] < finish:
        i += 1
    return i`,englishPseudocode:{javascript:`FUNCTION find the next available job
    Begin immediately after the current job
    While the candidate starts before the current job finishes:
        Move to the next candidate
    Return this position, using the list length if none fits`,python:`FUNCTION find the next available job
    Begin immediately after the current job
    While the candidate starts before the current job finishes:
        Move to the next candidate
    Return this position, using the list length if none fits`},walkthrough:`Starts [1, 2, 4, 6], current job at index 0, finish 4.
Index 1 starts at 2 and overlaps.
Index 2 starts at 4 and fits.
Return 2.`,pythonWalkthrough:`Starts [1, 2, 4, 6], current job at index 0, finish 4.
Index 1 starts at 2 and overlaps.
Index 2 starts at 4 and fits.
Return 2.`,explanation:"Every earlier rejected start overlaps, so the first surviving index is the next decision.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of jobs"},example:`starts = [1, 2, 4, 6]
job = 0
finish = 4
Output = 2`}],n=[{args:[[1,2,4,6],0,4],want:2},{args:[[1,2,4,6],2,8],want:4}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
