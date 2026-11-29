const e=`Possible starts are ordered. The predicate is false up to a boundary and true afterward. Given inclusive lo < hi and whether their lower midpoint passes, return the new inclusive bounds for the first true start. Assume at least one start in the interval passes.

**Examples**

\`\`\`text
lo = 0
hi = 4
passes = true
Output = [0, 2]
\`\`\`

\`\`\`text
lo = 0
hi = 4
passes = false
Output = [3, 4]
\`\`\`

\`\`\`text
lo = 2
hi = 3
passes = false
Output = [3, 3]
\`\`\``,s=[{title:"Keep one possible first passing window",intuition:"Once starts begin passing they never fail again, so one observation eliminates a contiguous group of candidates.",approach:"Keep a passing midpoint or move the lower boundary past a failing midpoint.",hints:["A passing midpoint could be the answer itself."],code:`function solve(lo, hi, passes) {
    let mid = Math.floor((lo + hi) / (2));
    if (passes) {
        return [lo, mid];
    }
    return [mid + 1, hi];
}`,pythonCode:`def solve(lo, hi, passes):
    mid = (lo+hi) // 2
    if passes:
        return [lo,mid]
    return [mid+1,hi]`,englishPseudocode:{javascript:`FUNCTION narrow one search for the first pass
    Inspect the middle candidate
    If it passes, it might be the first pass so retain it and the earlier side
    If it fails, no earlier candidate can pass
    Return the narrower bounds`,python:`FUNCTION narrow one search for the first pass
    Inspect the middle candidate
    If it passes, it might be the first pass so retain it and the earlier side
    If it fails, no earlier candidate can pass
    Return the narrower bounds`},walkthrough:`1. Possible starts run from 0 through 4, with midpoint 2.
2. The midpoint passes. Starts 0 and 1 might also pass, and 2 itself stays possible.
3. Return [0,2]. A failure there would instead return [3,4].`,pythonWalkthrough:`1. Possible starts run from 0 through 4, with midpoint 2.
2. The midpoint passes. Starts 0 and 1 might also pass, and 2 itself stays possible.
3. Return [0,2]. A failure there would instead return [3,4].`,explanation:"Repeating this single update yields the lower-bound loop used for choosing between sorted windows.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lo = 0
hi = 4
passes = true
Output = [0, 2]`}],n=[{args:[0,4,!0],want:[0,2]},{args:[0,4,!1],want:[3,4]},{args:[2,3,!1],want:[3,3]}],t={descriptionMarkdown:e,solutions:s,cases:n};export{n as cases,t as default,e as descriptionMarkdown,s as solutions};
