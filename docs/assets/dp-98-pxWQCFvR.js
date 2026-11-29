const e=`Cross the two tolls [2, 5]. A pass waives one toll. Return the cheaper of saving it for the second square and using it immediately.

a and b are the nonnegative prices of two successive tolls.

**Examples**

\`\`\`text
a = 2
b = 5
Output = 2
\`\`\`

\`\`\`text
a = 9
b = 3
Output = 3
\`\`\``,t=[{title:"Waive one toll on a line",intuition:"Waiving the first toll leaves only the second to pay. Waiving the second leaves only the first.",approach:"Calculate the remaining charge for both possible waiver choices and return the cheaper one.",hints:["Which toll do you still pay when you waive the other one?"],code:`function solve(a, b) {
    return Math.min(a, b);
}`,pythonCode:`def solve(a, b):
    return min(a, b)`,englishPseudocode:{javascript:`FUNCTION find the cheaper use of one pass on two tolls
    Compare paying the first toll with paying the second toll
    Return the cheaper payment`,python:`FUNCTION find the cheaper use of one pass on two tolls
    Compare paying the first toll with paying the second toll
    Return the cheaper payment`},walkthrough:`1. Waive 2 now and pay 5 later: total 5.
2. Pay 2 now and waive 5 later: total 2.
3. Return 2.`,pythonWalkthrough:`1. Waive 2 now and pay 5 later: total 5.
2. Pay 2 now and waive 5 later: total 2.
3. Return 2.`,explanation:"Waiving a larger toll never costs more than waiving the smaller of two nonnegative tolls.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 2
b = 5
Output = 2`}],n=[{args:[2,5],want:2},{args:[9,3],want:3}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
