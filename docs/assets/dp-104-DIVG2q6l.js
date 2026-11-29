const e=`The best total ending at the previous position is 4. Append -8 and choose between extending the stretch and taking -8 alone. Repeat with a previous best of -4 and an incoming 3.

**Examples**

\`\`\`text
previous = 4
value = -8
Output = -4
\`\`\`

\`\`\`text
previous = -4
value = 3
Output = 3
\`\`\``,t=[{title:"Extend a stretch or start over",intuition:"Every nonempty stretch ending here either extends the best contiguous stretch ending immediately before it or starts fresh here.",approach:"Add the new value to the previous ending sum and compare the result with starting over at the incoming value.",hints:["Which is better, carrying the earlier sum along or leaving it behind?"],code:`function solve(previous, value) {
    return Math.max(previous + value, value);
}`,pythonCode:`def solve(previous, value):
    return max(previous + value, value)`,englishPseudocode:{javascript:`FUNCTION update the best sum ending here
    Extend the previous best stretch with this value
    Compare that sum with starting fresh at this value
    Return the larger sum`,python:`FUNCTION update the best sum ending here
    Extend the previous best stretch with this value
    Compare that sum with starting fresh at this value
    Return the larger sum`},walkthrough:`1. Extend the old total 4 by -8 and get -4.
2. Restarting would give -8.
3. The larger ending sum is -4.`,pythonWalkthrough:`1. Extend the old total 4 by -8 and get -4.
2. Restarting would give -8.
3. The larger ending sum is -4.`,explanation:"A negative earlier sum makes the incoming value worse. This single comparison covers both continuing and restarting.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`previous = 4
value = -8
Output = -4`}],n=[{args:[4,-8],want:-4},{args:[-4,3],want:3}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
