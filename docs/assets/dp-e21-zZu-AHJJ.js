const e=`A coin lands heads with probability one quarter. Return the probabilities of zero heads and one head.

Each input probability is between zero and one.

**Examples**

\`\`\`text
p = 0.25
Output = [0.75, 0.25]
\`\`\`

\`\`\`text
p = 1
Output = [0, 1]
\`\`\``,t=[{title:"Fill the one-coin row",intuition:"A single toss has exactly two possible head counts. Their probabilities must add to one.",approach:"Assign the head probability and its complement to their respective head counts.",hints:["What probability remains after counting heads?"],code:`function solve(p) {
    return [1 - p, p];
}`,pythonCode:`def solve(p):
    return [1 - p, p]`,englishPseudocode:{javascript:`FUNCTION build the distribution for one flip
    Record the chance of tails under zero heads
    Record the chance of heads under one head
    Return the two probabilities in that order`,python:`FUNCTION build the distribution for one flip
    Record the chance of tails under zero heads
    Record the chance of heads under one head
    Return the two probabilities in that order`},walkthrough:`Heads has probability 0.25.
The remaining 0.75 belongs to tails.
Return [0.75, 0.25].`,pythonWalkthrough:`Heads has probability 0.25.
The remaining 0.75 belongs to tails.
Return [0.75, 0.25].`,explanation:"These two entries exhaust the outcomes and therefore sum to one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`p = 0.25
Output = [0.75, 0.25]`}],n=[{args:[.25],want:[.75,.25]},{args:[1],want:[0,1]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
