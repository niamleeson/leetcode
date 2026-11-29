const e="A Boolean list has zero or more false entries followed by true entries. Return the first true index, or the list length if none pass.\n\n**Examples**\n\n```text\ntests = [false, true, true]\nOutput = 1\n```\n\n```text\ntests = [false, false]\nOutput = 2\n```\n\n```text\ntests = []\nOutput = 0\n```",t=[{title:"Find the first passing test",intuition:"A passing midpoint could itself be the earliest pass.",approach:"Keep the midpoint on a pass and move past it on a failure.",hints:["Which branch must keep the midpoint?"],code:`function solve(tests) {
    let lo = 0;
    let hi = tests.length;
    while (lo < hi) {
        let mid = Math.floor((lo + hi) / (2));
        if (tests[mid]) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
}`,pythonCode:`def solve(tests):
    lo = 0
    hi = len(tests)
    while lo < hi:
        mid = (lo + hi) // 2
        if tests[mid]:
            hi = mid
        else:
            lo = mid + 1
    return lo`,englishPseudocode:{javascript:`FUNCTION find the first passing slot
    Begin with the entire list and its far boundary
    While more than one answer remains:
        Keep a passing middle slot as a possible first
        Otherwise discard through the failing middle slot
    Return the boundary where the search closed`,python:`FUNCTION find the first passing slot
    Begin with the entire list and its far boundary
    While more than one answer remains:
        Keep a passing middle slot as a possible first
        Otherwise discard through the failing middle slot
    Return the boundary where the search closed`},walkthrough:`1. For [false,true,true], start with boundaries 0 and 3.
2. Middle slot 1 passes, so keep 1 as the upper boundary.
3. Slot 0 fails, moving the lower boundary to 1. Return 1.`,pythonWalkthrough:`1. For [false,true,true], start with boundaries 0 and 3.
2. Middle slot 1 passes, so keep 1 as the upper boundary.
3. Slot 0 fails, moving the lower boundary to 1. Return 1.`,explanation:"The list length is an initial sentinel representing no passing entry. A real pass can only move the answer left.",timeComplexity:"O(log(N + 1))",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`tests = [false, true, true]
Output = 1`}],n=[{args:[[!1,!0,!0]],want:1},{args:[[!1,!1]],want:2},{args:[[]],want:0}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
