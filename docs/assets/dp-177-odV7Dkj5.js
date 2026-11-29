const t=`In sorted start times [2, 4, 4, 7], find the first index compatible with end time 4. At an exact match keep that position as a candidate and check whether an earlier one also fits.

starts is sorted. Return a zero-based index, or the list length if every start is too early.

**Examples**

\`\`\`text
starts = [2, 4, 4, 7]
finish = 4
Output = 1
\`\`\`

\`\`\`text
starts = [2, 4, 4, 7]
finish = 8
Output = 4
\`\`\`

\`\`\`text
starts = []
finish = 2
Output = 0
\`\`\``,e=[{title:"Find a starting time by halving",intuition:"An exact match can have an earlier equal neighbor. Keep it as a possible insertion position while continuing the search to its left.",approach:"Search for the first start at or after the finishing time, including equal starts.",hints:["Keep a matching middle index available in case it is the earliest."],code:`function solve(starts, finish) {
    let lo = 0;
    let hi = starts.length;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (starts[mid] < finish) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,pythonCode:`def solve(starts, finish):
    lo, hi = 0, len(starts)
    while lo < hi:
        mid = (lo + hi) // 2
        if starts[mid] < finish:
            lo = mid + 1
        else:
            hi = mid
    return lo`,englishPseudocode:{javascript:`FUNCTION find a starting time by halving
    Allow every insertion position, including the one beyond the list
    While the boundaries differ:
        Inspect the middle starting time
        If the job starts too early, discard it and every earlier start
        Otherwise keep the midpoint and all remaining positions to its left
    Return the shared boundary`,python:`FUNCTION find a starting time by halving
    Allow every insertion position, including the one beyond the list
    While the boundaries differ:
        Inspect the middle starting time
        If the job starts too early, discard it and every earlier start
        Otherwise keep the midpoint and all remaining positions to its left
    Return the shared boundary`},walkthrough:`For starts [2, 4, 4, 7] and finish 4, begin with positions 0 through 4.
Middle 2 starts at 4, so keep 0 through 2.
Middle 1 also starts at 4, so keep 0 through 1.
Middle 0 starts at 2, so keep only 1.
Return 1.`,pythonWalkthrough:`For starts [2, 4, 4, 7] and finish 4, begin with positions 0 through 4.
Middle 2 starts at 4, so keep 0 through 2.
Middle 1 also starts at 4, so keep 0 through 1.
Middle 0 starts at 2, so keep only 1.
Return 1.`,explanation:"Keeping the middle as a candidate on equality is what finds the earliest compatible tie.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"number of jobs"},example:`starts = [2, 4, 4, 7]
finish = 4
Output = 1`}],n=[{args:[[2,4,4,7],4],want:1},{args:[[2,4,4,7],8],want:4},{args:[[],2],want:0}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
