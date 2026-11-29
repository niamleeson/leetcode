const e=`Given whether the current letter matches a starred token, whether skipping the token succeeds, and whether consuming one letter and keeping the token succeeds, decide if this state matches.

**Examples**

\`\`\`text
fits = true
skip = false
consume = true
Output = true
\`\`\`

\`\`\`text
fits = false
skip = true
consume = false
Output = true
\`\`\`

\`\`\`text
fits = false
skip = false
consume = true
Output = false
\`\`\``,t=[{title:"Choose how a starred token matches",intuition:"An arbitrary count of repeated letters can be described by two choices.",approach:"Allow the zero-copy branch whenever its continuation succeeds. Return whether either branch works.",hints:["After consuming one letter the star is still available."],code:`function solve(fits, skip, consume) {
    return skip || (fits && consume);
}`,pythonCode:`def solve(fits, skip, consume):
    return skip or (fits and consume)`,englishPseudocode:{javascript:`FUNCTION Choose how a starred token matches
    Allow the zero-copy branch whenever its continuation succeeds.
    For a positive number of copies, first require a matching letter and then a successful continuation at the same token.
    Return whether either branch works.`,python:`FUNCTION Choose how a starred token matches
    Allow the zero-copy branch whenever its continuation succeeds.
    For a positive number of copies, first require a matching letter and then a successful continuation at the same token.
    Return whether either branch works.`},walkthrough:`For "aa" and "a*", skipping fails because input remains.
Taking one a matches, and the same token can match the remaining a. Return true.`,pythonWalkthrough:`For "aa" and "a*", skipping fails because input remains.
Taking one a matches, and the same token can match the remaining a. Return true.`,explanation:"The consuming branch advances the input and the skipping branch advances the pattern, so recursion always makes progress.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`fits = true
skip = false
consume = true
Output = true`}],n=[{args:[!0,!1,!0],want:!0},{args:[!1,!0,!1],want:!0},{args:[!1,!1,!0],want:!1}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
