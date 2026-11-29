const e=`For a query from a to b, you are given whether a already reaches b, whether a reaches k, and whether k reaches b. Return whether a can reach b after permitting k as an intermediate course.

**Examples**

\`\`\`text
direct = false
first_leg = true
second_leg = true
Output = true
\`\`\`

\`\`\`text
direct = false
first_leg = true
second_leg = false
Output = false
\`\`\`

\`\`\`text
direct = true
first_leg = false
second_leg = false
Output = true
\`\`\``,t=[{title:"Allow one course as a stopover",intuition:"An existing route survives unchanged. A new route through the permitted stopover must contain both legs.",approach:"Accept either an already known route or a route with both required legs through the allowed intermediate course.",hints:["A route ending at k alone has not arrived at b."],code:`function solve(direct, firstLeg, secondLeg) {
    return direct || (firstLeg && secondLeg);
}`,pythonCode:`def solve(direct, first_leg, second_leg):
    return direct or (first_leg and second_leg)`,englishPseudocode:{javascript:`FUNCTION allow one course as a stopover
    If a route was already known, keep it
    Otherwise check whether both legs through the intermediate course exist
    Return whether either kind of route works`,python:`FUNCTION allow one course as a stopover
    If a route was already known, keep it
    Otherwise check whether both legs through the intermediate course exist
    Return whether either kind of route works`},walkthrough:`No route from 0 to 2 was known. The legs 0→1 and 1→2 are both marked true.
Permitting 1 as a stopover joins the legs.
Return true for 0→2.`,pythonWalkthrough:`No route from 0 to 2 was known. The legs 0→1 and 1→2 are both marked true.
Permitting 1 as a stopover joins the legs.
Return true for 0→2.`,explanation:"Applying the same decision to every source and destination for each possible intermediate is the Floyd–Warshall reachability update.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`direct = false
first_leg = true
second_leg = true
Output = true`}],r=[{args:[!1,!0,!0],want:!0},{args:[!1,!0,!1],want:!1},{args:[!0,!1,!1],want:!0}],n={descriptionMarkdown:e,solutions:t,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as solutions};
