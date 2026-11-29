const e=`In a sorted list of distinct positive candidates, choose the current value once. Return the remaining target and the next allowed index. A reusable candidate stays available; a one-copy candidate does not. Assume this choice fits.

**Examples**

\`\`\`text
values = [2, 3]
i = 0
target = 6
reusable = true
Output = [4, 0]
\`\`\`

\`\`\`text
values = [2, 3]
i = 0
target = 6
reusable = false
Output = [4, 1]
\`\`\``,t=[{title:"Continue after taking a candidate",intuition:"Taking a value always reduces the target. Reuse affects only the boundary of the next search.",approach:"Return the balance after this purchase together with the first candidate allowed on the next purchase.",hints:["Which part of the answer changes when stock changes?"],code:`function solve(values, i, target, reusable) {
    const left = target - values[i];
    if (reusable) return [left, i];
    return [left, i + 1];
}`,pythonCode:`def solve(values, i, target, reusable):
    left = target - values[i]
    if reusable:
        return [left, i]
    return [left, i + 1]`,englishPseudocode:{javascript:`FUNCTION continue after taking a candidate
    Deduct the chosen value from the remaining target
    If another copy may be used, keep this candidate as the next starting position
    Otherwise begin after it
    Return the balance and starting position`,python:`FUNCTION continue after taking a candidate
    Deduct the chosen value from the remaining target
    If another copy may be used, keep this candidate as the next starting position
    Otherwise begin after it
    Return the balance and starting position`},walkthrough:`Candidates [2,3], choose index 0 toward 6.
The balance drops to 4.
Reuse allows index 0 again.
Return [4,0].`,pythonWalkthrough:`Candidates [2,3], choose index 0 toward 6.
The balance drops to 4.
Reuse allows index 0 again.
Return [4,0].`,explanation:"On the one-copy branch a different candidate can still be taken after the chosen position.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`values = [2, 3]
i = 0
target = 6
reusable = true
Output = [4, 0]`}],n=[{args:[[2,3],0,6,!0],want:[4,0]},{args:[[2,3],0,6,!1],want:[4,1]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
