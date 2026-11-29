const e=`Flip an independent fair coin after the first. Find the probability of exactly one head by adding the two disjoint ways to get it.

**Examples**

\`\`\`text
first = 0.25
second = 0.5
Output = 0.5
\`\`\`

\`\`\`text
first = 0
second = 1
Output = 1
\`\`\``,n=[{title:"Add one more coin",intuition:"Exactly one head can occur in two mutually exclusive ways. Independence lets us multiply probabilities within each way.",approach:"Add the probabilities of heads then tails and tails then heads.",hints:["Which two orders give a single head?"],code:`function solve(first, second) {
    return (first * (1 - second)) + ((1 - first) * second);
}`,pythonCode:`def solve(first, second):
    return first * (1 - second) + (1 - first) * second`,englishPseudocode:{javascript:`FUNCTION find the chance of exactly one head
    Find the chance of heads then tails
    Find the chance of tails then heads
    Add those two chances`,python:`FUNCTION find the chance of exactly one head
    Find the chance of heads then tails
    Find the chance of tails then heads
    Add those two chances`},walkthrough:`First coin heads, second tails: 0.25 × 0.5 = 0.125.
First tails, second heads: 0.75 × 0.5 = 0.375.
Return 0.5.`,pythonWalkthrough:`First coin heads, second tails: 0.25 × 0.5 = 0.125.
First tails, second heads: 0.75 × 0.5 = 0.375.
Return 0.5.`,explanation:"The two counted events cannot happen together, so adding their probabilities counts each outcome once.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 0.25
second = 0.5
Output = 0.5`}],t=[{args:[.25,.5],want:.5},{args:[0,1],want:1}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
