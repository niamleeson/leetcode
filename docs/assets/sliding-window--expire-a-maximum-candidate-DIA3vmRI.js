const e=`The oldest candidate is at index candidate. A fixed-width window ends at right and has positive width k. Return whether the candidate lies before the window. Assume candidate is at most right and the window is fully formed.

**Examples**

\`\`\`text
candidate = 2
right = 5
k = 3
Output = true
\`\`\`

\`\`\`text
candidate = 3
right = 5
k = 3
Output = false
\`\`\``,t=[{title:"Expire a maximum candidate",intuition:"A stored value must still belong to the current window. Its original index tells you when it expires.",approach:"Locate the first index still covered by the window.",hints:["An index equal to the left edge still belongs to the window."],code:`function solve(candidate, right, k) {
    const left = right - k + 1;
    return candidate < left;
}`,pythonCode:`def solve(candidate, right, k):
    left = right - k + 1
    return candidate < left`,englishPseudocode:{javascript:`FUNCTION expire a maximum candidate
    Locate the first index still covered by the window
    Return whether the candidate lies strictly before that index`,python:`FUNCTION expire a maximum candidate
    Locate the first index still covered by the window
    Return whether the candidate lies strictly before that index`},walkthrough:`A width-three window ending at index 5 covers indices 3, 4, 5.
Candidate 2 falls before 3.
Return true.`,pythonWalkthrough:`A width-three window ending at index 5 covers indices 3, 4, 5.
Candidate 2 falls before 3.
Return true.`,explanation:"A queue of candidates ordered by arrival can expire its oldest entry from the front.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`candidate = 2
right = 5
k = 3
Output = true`}],n=[{args:[2,5,3],want:!0},{args:[3,5,3],want:!1}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
