const e=`Two independent coins land heads with probabilities a and b. Return the probability of heads on both coins. Each probability is between zero and one.

**Examples**

\`\`\`text
a = 0.5
b = 0.25
Output = 0.125
\`\`\`

\`\`\`text
a = 1
b = 0
Output = 0
\`\`\``,t=[{title:"Find the chance of two heads",intuition:"Among the outcomes in which the first coin is heads, the fraction with a second head is still b.",hints:["Are you counting two alternative outcomes or one outcome with two requirements?"],approach:"Multiply the two independent probabilities.",code:`function solve(a, b) {
    return a * b;
}`,pythonCode:`def solve(a, b):
    return a * b`,walkthrough:`Suppose a is 0.5 and b is 0.25. Of eight equally weighted slots, four pass the first test.
One quarter of those four passes the second, leaving one of eight. Return 0.125.`,pythonWalkthrough:`Suppose a is 0.5 and b is 0.25. Of eight equally weighted slots, four pass the first test.
One quarter of those four passes the second, leaving one of eight. Return 0.125.`,explanation:"Independence permits the second probability to stay unchanged after conditioning on the first head.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION find the chance of two heads
    Take the fraction of outcomes with heads on the first coin
    Keep only the fraction of those with heads on the second coin
    Return the chance that both requirements hold`,python:`FUNCTION find the chance of two heads
    Take the fraction of outcomes with heads on the first coin
    Keep only the fraction of those with heads on the second coin
    Return the chance that both requirements hold`},example:`a = 0.5
b = 0.25
Output = 0.125`}],n=[{args:[.5,.25],want:.125},{args:[1,0],want:0},{args:[1,1],want:1}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
