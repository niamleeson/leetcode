const e=`A landing is open or blocked. The number of reachable launch points in its allowed distance window is already known. Decide if this landing is reachable.

**Examples**

\`\`\`text
open = true
launches = 2
Output = true
\`\`\`

\`\`\`text
open = false
launches = 2
Output = false
\`\`\`

\`\`\`text
open = true
launches = 0
Output = false
\`\`\``,n=[{title:"Is there a legal launch?",intuition:"A legal jump needs both a usable source and an open destination.",approach:"Check that the destination is open. Return whether it also has at least one reachable launch point.",hints:["Each launch in the count already satisfies the distance rules."],code:`function solve(open, launches) {
    return open && launches > 0;
}`,pythonCode:`def solve(open, launches):
    return open and launches > 0`,englishPseudocode:{javascript:`FUNCTION Is there a legal launch?
    Check that the destination is open.
    Return whether it also has at least one reachable launch point.`,python:`FUNCTION Is there a legal launch?
    Check that the destination is open.
    Return whether it also has at least one reachable launch point.`},walkthrough:`An open landing with two eligible launches is reachable.
Blocking that landing rules out both jumps.`,pythonWalkthrough:`An open landing with two eligible launches is reachable.
Blocking that landing rules out both jumps.`,explanation:"A sliding count of reachable sources handles holes in the array that a single farthest index would hide.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`open = true
launches = 2
Output = true`}],a=[{args:[!0,2],want:!0},{args:[!1,2],want:!1},{args:[!0,0],want:!1}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
