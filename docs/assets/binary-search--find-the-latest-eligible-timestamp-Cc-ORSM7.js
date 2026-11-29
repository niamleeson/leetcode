const e=`Given distinct increasing timestamps and a query time, return the greatest eligible index or -1 when all entries are newer.

**Examples**

\`\`\`text
times = [2, 5, 9]
query = 6
Output = 1
\`\`\`

\`\`\`text
times = [4]
query = 2
Output = -1
\`\`\`

\`\`\`text
times = [4]
query = 4
Output = 0
\`\`\``,t=[{title:"Find the latest eligible timestamp",intuition:"All eligible entries come before the first late entry.",approach:"Find the first time greater than the query and step back once.",hints:["The timestamp may equal the requested time."],code:`function solve(times, query) {
    let lo = 0;
    let hi = times.length;
    while (lo < hi) {
        let mid = Math.floor((lo + hi) / (2));
        if (times[mid] <= query) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    return lo - 1;
}`,pythonCode:`def solve(times, query):
    lo = 0
    hi = len(times)
    while lo < hi:
        mid = (lo + hi) // 2
        if times[mid] <= query:
            lo = mid + 1
        else:
            hi = mid
    return lo - 1`,englishPseudocode:{javascript:`FUNCTION find the newest recorded time allowed
    Search for the first timestamp strictly after the query
    If the middle entry is eligible, search after it
    Otherwise keep it as the upper boundary
    Return the slot just before that boundary`,python:`FUNCTION find the newest recorded time allowed
    Search for the first timestamp strictly after the query
    If the middle entry is eligible, search after it
    Otherwise keep it as the upper boundary
    Return the slot just before that boundary`},walkthrough:`1. Times [2,5,9], query 6. Slot 1 holds 5, which qualifies.
2. Advance to 2. Slot 2 holds 9, which is too late.
3. The first late slot is 2, so return 1.`,pythonWalkthrough:`1. Times [2,5,9], query 6. Slot 1 holds 5, which qualifies.
2. Advance to 2. Slot 2 holds 9, which is too late.
3. The first late slot is 2, so return 1.`,explanation:"Do this search within the history for one key. Independent keys can keep separate histories.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`times = [2, 5, 9]
query = 6
Output = 1`}],n=[{args:[[2,5,9],6],want:1},{args:[[4],2],want:-1},{args:[[4],4],want:0}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
