const e="Have the zero case return 0. Its caller adds 1 and returns the answer. Check the value the caller receives.\n\n**Examples**\n\n```text\namount = 1\nOutput = 1\n```\n\n```text\namount = 3\nOutput = 3\n```",n=[{title:"Use one returned value",intuition:"A return value travels back to the caller, where it can contribute to a larger answer.",approach:"Call a helper that returns the empty sum, then add the caller’s contribution.",hints:["Which number comes back from the smaller call?"],code:`function solve(amount) {
    function zero() {
        return 0;
    }
    const smaller = zero();
    return smaller + amount;
}`,pythonCode:`def solve(amount):
    def zero():
        return 0
    smaller = zero()
    return smaller + amount`,englishPseudocode:{javascript:`FUNCTION use one returned value
    FUNCTION solve the empty sum
        Return zero
    Ask for the empty sum
    Add the supplied amount and return the new sum`,python:`FUNCTION use one returned value
    FUNCTION solve the empty sum
        Return zero
    Ask for the empty sum
    Add the supplied amount and return the new sum`},walkthrough:`The caller wants to add 1.
The smaller function returns 0.
The caller adds 1 to 0 and returns 1.`,pythonWalkthrough:`The caller wants to add 1.
The smaller function returns 0.
The caller adds 1 to 0 and returns 1.`,explanation:"The larger answer can use a smaller answer even when the helper itself prints nothing.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`amount = 1
Output = 1`}],t=[{args:[1],want:1},{args:[3],want:3}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
