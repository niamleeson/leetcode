const e=`low and high are the smallest and largest products of a nonempty stretch ending immediately before x. Return both extremes for stretches ending at x.

**Examples**

\`\`\`text
low = -6
high = 3
x = -2
Output = [-6, 12]
\`\`\`

\`\`\`text
low = -4
high = 2
x = 0
Output = [0, 0]
\`\`\``,t=[{title:"Update two product extremes",intuition:"A negative factor can turn the smallest old product into the largest new one.",approach:"Start a candidate at the current value alone. Return the smallest and largest of the three candidates.",hints:["Multiplying by a negative reverses order."],code:`function solve(low, high, x) {
    const extendLow = low * x;
    const extendHigh = high * x;
    return [Math.min(x, extendLow, extendHigh), Math.max(x, extendLow, extendHigh)];
}`,pythonCode:`def solve(low, high, x):
    extendLow = low * x
    extendHigh = high * x
    return [min(x, extendLow, extendHigh), max(x, extendLow, extendHigh)]`,englishPseudocode:{javascript:`FUNCTION Update two product extremes
    Start a candidate at the current value alone.
    Extend each previous extreme by this value.
    Return the smallest and largest of the three candidates.`,python:`FUNCTION Update two product extremes
    Start a candidate at the current value alone.
    Extend each previous extreme by this value.
    Return the smallest and largest of the three candidates.`},walkthrough:`Old range [−6, 3], new value −2.
Starting gives −2. Extending gives 12 and −6.
The new extremes are −6 and 12.`,pythonWalkthrough:`Old range [−6, 3], new value −2.
Starting gives −2. Extending gives 12 and −6.
The new extremes are −6 and 12.`,explanation:"Every stretch ending here either starts here or extends one old stretch. Extremes suffice for either sign.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`low = -6
high = 3
x = -2
Output = [-6, 12]`}],n=[{args:[-6,3,-2],want:[-6,12]},{args:[-4,2,0],want:[0,0]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
