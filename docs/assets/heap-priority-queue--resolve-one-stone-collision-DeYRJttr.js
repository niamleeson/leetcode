const e=`Given the two heaviest stones with weights a and b where a is at least b, return the weight to put back, using zero when both stones disappear.

**Examples**

\`\`\`text
a = 8
b = 3
Output = 5
\`\`\`

\`\`\`text
a = 4
b = 4
Output = 0
\`\`\``,t=[{title:"Resolve one stone collision",intuition:"All the smaller stone’s weight cancels an equal weight from the larger stone.",approach:"Subtract the smaller weight from the larger.",hints:["A collision can add at most one stone back."],code:`function solve(a, b) {
    return a - b;
}`,pythonCode:`def solve(a, b):
    return a-b`,englishPseudocode:{javascript:`FUNCTION resolve the two heaviest stones
    Consume the smaller stone’s full weight from the larger one
    Return the leftover weight, or zero for an exact tie`,python:`FUNCTION resolve the two heaviest stones
    Consume the smaller stone’s full weight from the larger one
    Return the leftover weight, or zero for an exact tie`},walkthrough:`1. Smash weights 8 and 3 together.
2. Three units cancel from both sides.
3. Return the leftover stone weight 5.`,pythonWalkthrough:`1. Smash weights 8 and 3 together.
2. Three units cancel from both sides.
3. Return the leftover stone weight 5.`,explanation:"A max-heap repeatedly exposes the two heaviest remaining stones and accepts a positive remainder.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 8
b = 3
Output = 5`}],n=[{args:[8,3],want:5},{args:[4,4],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
