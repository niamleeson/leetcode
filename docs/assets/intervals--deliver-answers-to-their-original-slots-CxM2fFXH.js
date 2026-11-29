const e="Requests have already been processed in sorted-value order. Each pair contains [original position, answer]. Positions form a permutation starting at zero. Return the answers in the order that the requests originally arrived.\n\n**Examples**\n\n```text\nresults = [[1, 4], [0, 2], [2, 2]]\nOutput = [2, 4, 2]\n```\n\n```text\nresults = [[0, -1]]\nOutput = [-1]\n```\n\n```text\nresults = []\nOutput = []\n```",t=[{title:"Deliver answers to their original slots",intuition:"The attached index belongs to the original input even after processing order changes.",approach:"Allocate one result slot per request and write each answer into its saved position.",hints:["Should the first answer you calculate always go in slot zero?"],code:`function solve(results) {
    const answers = Array(results.length);
    for (const [i, answer] of results) answers[i] = answer;
    return answers;
}`,pythonCode:`def solve(results):
    answers = [None] * len(results)
    for i, answer in results:
        answers[i] = answer
    return answers`,englishPseudocode:{javascript:`FUNCTION Deliver answers to their original slots
    Prepare one output slot for each request.
    For each completed request, place its answer in its original slot.
    Return the filled slots in their original order.`,python:`FUNCTION Deliver answers to their original slots
    Prepare one output slot for each request.
    For each completed request, place its answer in its original slot.
    Return the filled slots in their original order.`},walkthrough:`The sorted requests produced [[1, 4], [0, 2], [2, 2]].
Place 4 in slot 1. Place the first 2 in slot 0 and the other 2 in slot 2.
Reading slots from zero returns [2, 4, 2].`,pythonWalkthrough:`The sorted requests produced [[1, 4], [0, 2], [2, 2]].
Place 4 in slot 1. Place the first 2 in slot 0 and the other 2 in slot 2.
Reading slots from zero returns [2, 4, 2].`,explanation:"Duplicate values can receive identical answers while still requiring a distinct output position each.",timeComplexity:"O(Q)",spaceComplexity:"O(Q) for the returned answers",variables:{Q:"Number of processed requests."},example:`results = [[1, 4], [0, 2], [2, 2]]
Output = [2, 4, 2]`}],s=[{args:[[[1,4],[0,2],[2,2]]],want:[2,4,2]},{args:[[[0,-1]]],want:[-1]},{args:[[]],want:[]}],n={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,n as default,e as descriptionMarkdown,t as solutions};
