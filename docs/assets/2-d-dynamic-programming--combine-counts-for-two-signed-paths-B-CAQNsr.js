const t=`Two disjoint sets of sign assignments can both reach the same next total. Given the number of assignments in each set, return how many assignments reach that total in all.

**Examples**

\`\`\`text
first = 3
second = 2
Output = 5
\`\`\`

\`\`\`text
first = 0
second = 4
Output = 4
\`\`\``,e=[{title:"Combine counts for two signed paths",intuition:"Count all ways to reach a sum, even when different histories now share the same state.",approach:"Gather the assignments arriving by the first route. Add the assignments from the other route and return the total.",hints:["Can two different histories land at the same number?"],code:`function solve(first, second) {
    return first + second;
}`,pythonCode:`def solve(first, second):
    return first + second`,englishPseudocode:{javascript:`FUNCTION Combine counts for two signed paths
    Gather the assignments arriving by the first route.
    Add the assignments from the other route and return the total.`,python:`FUNCTION Combine counts for two signed paths
    Gather the assignments arriving by the first route.
    Add the assignments from the other route and return the total.`},walkthrough:`Three assignments reach a sum by adding the next number.
Two other assignments reach it by subtracting. All five count.`,pythonWalkthrough:`Three assignments reach a sum by adding the next number.
Two other assignments reach it by subtracting. All five count.`,explanation:"A map from sum to count can accumulate these contributions without listing the histories themselves.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = 3
second = 2
Output = 5`}],n=[{args:[3,2],want:5},{args:[0,4],want:4}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
