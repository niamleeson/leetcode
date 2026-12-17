const e='You have read a valid prefix made entirely of a\'s followed by b\'s. The flag `seenB` records whether that prefix already contains a b. Write `solve(seenB, letter)` for the next letter a or b. Return `0` if the enlarged prefix is valid and still has no b, `1` if it is valid and has a b, or `-1` if it is invalid.\n\n**Examples**\n\n```text\nseenB = true\nletter = "a"\nOutput = -1\n```\n\n```text\nseenB = false\nletter = "b"\nOutput = 1\n```',t={question:"What past event makes a new a illegal? Do you need the number of earlier b's?",answer:"Any earlier b is enough to rule out the new a. A single flag distinguishes the two valid phases."},a=[{title:"Update the letter-order state",intuition:"The first b closes the phase in which a is allowed. Further b's remain legal.",approach:"A b always leaves the state at 1. For an a, return −1 if b has appeared and 0 otherwise.",hints:["What happens when the very first letter is b?","Can a later b repair an a that came after an earlier b?"],explanation:"While the prefix is valid, all histories with the same flag have the same legal future letters. The flag therefore retains everything needed for one transition.",code:`function solve(seenB, letter) {
    if (letter === "b") return 1;
    return seenB ? -1 : 0;
}`,pythonCode:`def solve(seenB, letter):
    if letter == "b":
        return 1
    return -1 if seenB else 0`,englishPseudocode:{javascript:`FUNCTION update the letter-order state
    If the new letter is b, return the b phase
    Otherwise report a violation if b has appeared, or return the a phase`,python:`FUNCTION update the letter-order state
    If the new letter is b, return the b phase
    Otherwise report a violation if b has appeared, or return the a phase`},walkthrough:`1. Start with seenB = true and read a. Some b is already to its left.
2. The order has been violated, so return −1, regardless of how many earlier b's there were.`,pythonWalkthrough:`1. Start with seenB = true and read a. Some b is already to its left.
2. The order has been violated, so return −1, regardless of how many earlier b's there were.`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`seenB = true
letter = "a"
Output = -1`}],r=[{args:[!0,"a"],want:-1},{args:[!1,"b"],want:1},{args:[!1,"a"],want:0},{args:[!0,"b"],want:1}],n={descriptionMarkdown:e,designCheck:t,solutions:a,cases:r};export{r as cases,n as default,e as descriptionMarkdown,t as designCheck,a as solutions};
