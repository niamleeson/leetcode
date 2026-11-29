const t=`List the two nonempty contiguous stretches ending at 2 in [-3, 2]. Return the larger sum.

The two arguments are the values of a two-entry array, in order.

**Examples**

\`\`\`text
first = -3
last = 2
Output = 2
\`\`\`

\`\`\`text
first = 4
last = -1
Output = 3
\`\`\``,e=[{title:"End a stretch at the last value",intuition:"A stretch ending at the second number either contains the two numbers together or starts at the second.",approach:"Price the stretch consisting only of the last value, then the stretch containing both values.",hints:["If the last number must appear, where can a two-element stretch begin?"],code:`function solve(first, last) {
    let both = first + last;
    return Math.max(both, last);
}`,pythonCode:`def solve(first, last):
    both = first + last
    return max(both, last)`,englishPseudocode:{javascript:`FUNCTION find the largest sum ending at the second number
    Find the sum of the two-number stretch
    Compare it with taking the last number alone
    Return the larger ending sum`,python:`FUNCTION find the largest sum ending at the second number
    Find the sum of the two-number stretch
    Compare it with taking the last number alone
    Return the larger ending sum`},walkthrough:`1. The two stretches ending at 2 are [-3,2] with sum -1 and [2] with sum 2.
2. Return 2.`,pythonWalkthrough:`1. The two stretches ending at 2 are [-3,2] with sum -1 and [2] with sum 2.
2. Return 2.`,explanation:"The first value can be dropped even when the final value is required. A negative prefix can make a longer stretch worse.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = -3
last = 2
Output = 2`}],n=[{args:[-3,2],want:2},{args:[4,-1],want:3}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
