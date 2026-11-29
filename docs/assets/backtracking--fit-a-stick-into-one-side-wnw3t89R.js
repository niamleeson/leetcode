const e=`Given four current side lengths, a target, and the next stick length, return the indices of the sides that can receive the stick without exceeding the target.

**Examples**

\`\`\`text
sides = [3, 2, 1, 0]
target = 3
stick = 2
Output = [2, 3]
\`\`\`

\`\`\`text
sides = [1, 1, 1, 1]
target = 2
stick = 2
Output = []
\`\`\``,t=[{title:"Fit a stick into one side",intuition:"A side that already exceeds the target after a placement cannot become valid by adding more positive sticks.",approach:"Check the proposed length separately on the four sides.",hints:["Exactly reaching the target is legal."],code:`function solve(sides, target, stick) {
    const choices = [];
    for (let i = 0; i < sides.length; i++) {
        if (sides[i] + stick <= target) choices.push(i);
    }
    return choices;
}`,pythonCode:`def solve(sides, target, stick):
    return [i for i, length in enumerate(sides) if length + stick <= target]`,englishPseudocode:{javascript:`FUNCTION fit a stick into one side
    For each side:
        Add the next stick in imagination
        Keep this side if the new length fits
    Return the eligible side indices`,python:`FUNCTION fit a stick into one side
    For each side:
        Add the next stick in imagination
        Keep this side if the new length fits
    Return the eligible side indices`},walkthrough:`Sides [3,2,1,0], target 3, stick 2.
Proposed lengths are 5,4,3,2.
Only sides 2 and 3 fit.
Return [2,3].`,pythonWalkthrough:`Sides [3,2,1,0], target 3, stick 2.
Proposed lengths are 5,4,3,2.
Only sides 2 and 3 fit.
Return [2,3].`,explanation:"A recursive solver applies this check, places one stick, explores, then removes it before another placement.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`sides = [3, 2, 1, 0]
target = 3
stick = 2
Output = [2, 3]`}],i=[{args:[[3,2,1,0],3,2],want:[2,3]},{args:[[1,1,1,1],2,2],want:[]}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
