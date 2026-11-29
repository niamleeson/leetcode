const e=`Sensor timestamps are strictly increasing. A calibration at time t can use a reading only when its timestamp is strictly earlier than t. Return the latest eligible timestamp or null when none qualifies.

**Examples**

\`\`\`text
times = [2, 5, 9]
t = 5
Output = 2
\`\`\`

\`\`\`text
times = [5]
t = 5
Output = null
\`\`\``,t=[{title:"A reading taken earlier",intuition:"The first timestamp at or after calibration cuts off the entire eligible prefix.",approach:"Find that cutoff, then read the value immediately before it when one exists.",hints:["Which side of the cutoff owns a reading equal to t?"],code:`function solve(times, t) {
    let lo = 0;
    let hi = times.length;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (times[mid] < t) lo = mid + 1;
        else hi = mid;
    }
    return lo > 0 ? times[lo - 1] : null;
}`,pythonCode:`def solve(times, t):
    lo, hi = 0, len(times)
    while lo < hi:
        mid = (lo + hi) // 2
        if times[mid] < t:
            lo = mid + 1
        else:
            hi = mid
    return times[lo - 1] if lo > 0 else None`,englishPseudocode:{javascript:`FUNCTION a reading taken earlier
    Start with every possible cutoff, including after the last reading
    While the cutoff is unsettled:
        Keep searching later if the middle reading is strictly earlier
        Otherwise keep the middle as a possible first ineligible reading
    Return the preceding timestamp, or no reading if the cutoff starts the list`,python:`FUNCTION a reading taken earlier
    Start with every possible cutoff, including after the last reading
    While the cutoff is unsettled:
        Keep searching later if the middle reading is strictly earlier
        Otherwise keep the middle as a possible first ineligible reading
    Return the preceding timestamp, or no reading if the cutoff starts the list`},walkthrough:`1. Readings [2,5,9], calibration time 5. The middle 5 is already too late, so keep the first half.
2. The remaining middle reading 2 qualifies, putting the cutoff just after 2.
3. Return 2.`,pythonWalkthrough:`1. Readings [2,5,9], calibration time 5. The middle 5 is already too late, so keep the first half.
2. The remaining middle reading 2 qualifies, putting the cutoff just after 2.
3. Return 2.`,explanation:"A reading recorded exactly at t changes the answer compared with a latest-at-or-before query.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"number of readings"},example:`times = [2, 5, 9]
t = 5
Output = 2`}],i=[{args:[[2,5,9],5],want:2},{args:[[5],5],want:null},{args:[[],8],want:null},{args:[[3,8],9],want:8}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
