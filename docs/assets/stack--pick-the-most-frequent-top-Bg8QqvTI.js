const e="A frequency stack stores one stack per frequency. You are given the nonempty stack at its current highest frequency, with the most recent qualifying push on top. Return [value to pop, remaining entries in this bucket].\n\n**Examples**\n\n```text\nbucket = [5, 7]\nOutput = [7, [5]]\n```\n\n```text\nbucket = [3]\nOutput = [3, []]\n```",t=[{title:"Pick the most frequent top",intuition:"Frequency selects the bucket. Recency within that bucket settles the tie.",approach:"Use the provided bucket for the highest frequency. Return that value and the bucket after removal.",hints:["Which ordering is already represented within one frequency bucket?"],code:`function solve(bucket) {
    const value = bucket.pop();
    return [value, bucket];
}`,pythonCode:`def solve(bucket):
    value = bucket.pop()
    return [value, bucket]`,englishPseudocode:{javascript:`FUNCTION pick the most frequent top
    Use the provided bucket for the highest frequency
    Remove its most recently added entry
    Return that value and the bucket after removal`,python:`FUNCTION pick the most frequent top
    Use the provided bucket for the highest frequency
    Remove its most recently added entry
    Return that value and the bucket after removal`},walkthrough:`At the highest frequency, [5, 7] records 5 qualifying and then 7 qualifying.
The newer 7 wins the tie. Pop it.
Return [7, [5]].`,pythonWalkthrough:`At the highest frequency, [5, 7] records 5 qualifying and then 7 qualifying.
The newer 7 wins the tie. Pop it.
Return [7, [5]].`,explanation:"On each push, a value enters the bucket for its new frequency. Its older entry remains in the lower bucket for when its frequency falls again.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`bucket = [5, 7]
Output = [7, [5]]`}],n=[{args:[[5,7]],want:[7,[5]]},{args:[[3]],want:[3,[]]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
