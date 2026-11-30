const e=`Given the previous latest positions of low and high, update them after reading x at index i. Either marker may initially be -1.

**Examples**

\`\`\`text
lastLow = -1
lastHigh = -1
i = 2
x = 3
low = 3
high = 3
Output = [2, 2]
\`\`\`

\`\`\`text
lastLow = 1
lastHigh = 2
i = 4
x = 5
low = 1
high = 5
Output = [1, 4]
\`\`\``,n=[{title:"Update both bound positions on one reading",intuition:"A reading can satisfy both requirements. Two independent checks preserve that case.",approach:"Test the value against each required bound separately and keep each most recent matching position.",hints:["What if low and high are the same number?"],code:`function solve(lastLow, lastHigh, i, x, low, high) {
    if (x === low) lastLow = i;
    if (x === high) lastHigh = i;
    return [lastLow, lastHigh];
}`,pythonCode:`def solve(lastLow, lastHigh, i, x, low, high):
    if x == low:
        lastLow = i
    if x == high:
        lastHigh = i
    return [lastLow, lastHigh]`,englishPseudocode:{javascript:`FUNCTION update both bound positions on one reading
    If the value equals the lower bound, record the new lower-bound position
    Independently, if it equals the upper bound, record the new upper-bound position
    Return both positions`,python:`FUNCTION update both bound positions on one reading
    If the value equals the lower bound, record the new lower-bound position
    Independently, if it equals the upper bound, record the new upper-bound position
    Return both positions`},explanation:"If both bounds equal the current value both markers must advance. Leaving either marker stale would discard valid slices.",walkthrough:"Both bounds equal 3, neither has appeared, and index 2 holds 3. The first check records 2 for low. The second also records 2 for high. Return [2,2].",pythonWalkthrough:"Both bounds equal 3, neither has appeared, and index 2 holds 3. The first check records 2 for low. The second also records 2 for high. Return [2,2].",example:`lastLow = -1
lastHigh = -1
i = 2
x = 3
low = 3
high = 3
Output = [2, 2]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],t=[{args:[-1,-1,2,3,3,3],want:[2,2]},{args:[1,2,4,5,1,5],want:[1,4]},{args:[1,2,4,3,1,5],want:[1,2]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
