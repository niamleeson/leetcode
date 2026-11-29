const e="This is a sequential model of a counting semaphore. Given the number of available permits, return the count after one worker attempts to acquire one. If no permit exists, the worker waits and the count stays zero.\n\n**Examples**\n\n```text\npermits = 2\nOutput = 1\n```\n\n```text\npermits = 0\nOutput = 0\n```",t=[{title:"Can one worker take a permit?",intuition:"A successful acquisition consumes one permit. A blocked worker consumes nothing.",approach:"If no permit is available, keep the count at zero. Otherwise use one permit and return the remainder.",hints:["What happens when the count starts at zero?"],code:`function solve(permits) {
    if (permits === 0) return 0;
    return permits - 1;
}`,pythonCode:`def solve(permits):
    if permits == 0:
        return 0
    return permits - 1`,englishPseudocode:{javascript:`FUNCTION Can one worker take a permit? with permits
    If no permit is available, keep the count at zero.
    Otherwise use one permit and return the remainder.`,python:`FUNCTION Can one worker take a permit? with permits
    If no permit is available, keep the count at zero.
    Otherwise use one permit and return the remainder.`},walkthrough:`1. Start with two available permits.
2. One worker takes one. A single permit remains, so return 1.`,pythonWalkthrough:`1. Start with two available permits.
2. One worker takes one. A single permit remains, so return 1.`,explanation:"The exercise isolates the permit-count decision. A real semaphore makes testing and consuming one permit atomic.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`permits = 2
Output = 1`}],n=[{args:[2],want:1},{args:[0],want:0},{args:[1],want:0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
