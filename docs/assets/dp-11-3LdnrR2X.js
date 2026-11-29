const t=`The one-step branch has one completion and the two-step branch has one. Return their combined count.

**Examples**

\`\`\`text
after_one = 1
after_two = 1
Output = 2
\`\`\`

\`\`\`text
after_one = 3
after_two = 2
Output = 5
\`\`\`

\`\`\`text
after_one = 0
after_two = 1
Output = 1
\`\`\``,n=[{title:"Combine two supplied counts",intuition:"A finished route starts with exactly one of the two moves. The two groups can be added without counting a route twice.",approach:"Add the two supplied completion counts.",hints:["Can the same route start with both moves?"],code:`function solve(afterOne, afterTwo) {
    return afterOne + afterTwo;
}`,pythonCode:`def solve(after_one, after_two):
    return after_one + after_two`,englishPseudocode:{javascript:`FUNCTION combine two supplied counts
    Count the completions beginning with one step
    Add the completions beginning with two steps
    Return their combined count`,python:`FUNCTION combine two supplied counts
    Count the completions beginning with one step
    Add the completions beginning with two steps
    Return their combined count`},walkthrough:`One completion begins with a single step.
One completion begins with a double step.
Add the two disjoint counts and return 2.`,pythonWalkthrough:`One completion begins with a single step.
One completion begins with a double step.
Add the two disjoint counts and return 2.`,explanation:"Knowing how many continuations belong to each first move is enough to count all routes.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`after_one = 1
after_two = 1
Output = 2`}],e=[{args:[1,1],want:2},{args:[3,2],want:5},{args:[0,1],want:1}],o={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
