const e="You are given one boolean per possible start in order. False means move right; true means stay. All false values precede all true values and at least the last value is true. Return the first true index using binary search.\n\n**Examples**\n\n```text\ncan_stay = [false, false, true, true]\nOutput = 2\n```\n\n```text\ncan_stay = [true]\nOutput = 0\n```",t=[{title:"Find the first window that can stay",intuition:"The first acceptable start lies in a monotone list of decisions. A single decision can eliminate half the starts.",approach:"Keep the full range of possible starts. Return the remaining start.",hints:["A true middle position might itself be the first true."],code:`function solve(canStay) {
    let lo = 0;
    let hi = canStay.length - 1;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (canStay[mid]) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
}`,pythonCode:`def solve(can_stay):
    lo = 0
    hi = len(can_stay) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if can_stay[mid]:
            hi = mid
        else:
            lo = mid + 1
    return lo`,englishPseudocode:{javascript:`FUNCTION find the first window that can stay
    Keep the full range of possible starts
    While multiple starts remain:
        Inspect the middle start
        If it can stay, keep it and all earlier candidates
        Otherwise discard it and every earlier candidate
    Return the remaining start`,python:`FUNCTION find the first window that can stay
    Keep the full range of possible starts
    While multiple starts remain:
        Inspect the middle start
        If it can stay, keep it and all earlier candidates
        Otherwise discard it and every earlier candidate
    Return the remaining start`},walkthrough:`For [false, false, true, true], search 0 through 3.
Middle 1 says move, so keep 2 through 3.
Middle 2 says stay, so keep only 2. Return 2.`,pythonWalkthrough:`For [false, false, true, true], search 0 through 3.
Middle 1 says move, so keep 2 through 3.
Middle 2 says stay, so keep only 2. Return 2.`,explanation:"The true/false list represents comparisons that the full closest-elements algorithm computes on demand.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of candidate starts."},example:`can_stay = [false, false, true, true]
Output = 2`}],n=[{args:[[!1,!1,!0,!0]],want:2},{args:[[!0]],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
