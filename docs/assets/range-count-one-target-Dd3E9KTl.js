const t=`A team has count qualifying shifts so far. Given the next shift length hours and target, return the new number of qualifying shifts.

**Examples**

\`\`\`text
count = 2
hours = 8
target = 5
Output = 3
\`\`\`

\`\`\`text
count = 2
hours = 4
target = 5
Output = 2
\`\`\``,e=[{title:"Update the count for one shift",intuition:"The answer counts people. One qualifying employee increases it by exactly one regardless of the number of hours.",hints:["Does an eight-hour shift add eight people or one person?"],approach:"Leave the count unchanged for a short shift. Increment it once when the inclusive test passes.",code:`function solve(count, hours, target) {
    if (hours >= target) {
        count += 1;
    }
    return count;
}`,pythonCode:`def solve(count, hours, target):
    if hours >= target:
        count += 1
    return count`,englishPseudocode:{javascript:`FUNCTION count one shift
    If the next shift meets the goal:
        Count one more qualifying shift
    Return the updated count`,python:`FUNCTION count one shift
    If the next shift meets the goal:
        Count one more qualifying shift
    Return the updated count`},walkthrough:"Begin at 2. The new shift lasts 8 hours, which meets the goal of 5. Count one person and return 3.",pythonWalkthrough:"Begin at 2. The new shift lasts 8 hours, which meets the goal of 5. Count one person and return 3.",explanation:"Processing a shift changes the answer by either zero or one.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`count = 2
hours = 8
target = 5
Output = 3`}],n=[{args:[2,8,5],want:3},{args:[2,4,5],want:2},{args:[0,5,5],want:1}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
