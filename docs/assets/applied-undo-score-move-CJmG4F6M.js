const e="A game starts at score 1. A move can add one or double the score. For a target above 1, return the preceding score after undoing a double when the target is even, or undoing an increment when it is odd.\n\n**Examples**\n\n```text\ntarget = 7\nOutput = 6\n```\n\n```text\ntarget = 8\nOutput = 4\n```",t=[{title:"Work one score move backward",intuition:"Doubling always produces an even result. An odd result must have come from an increment.",approach:"If the target is even, undo a double by halving it. Otherwise undo an increment by taking away one.",hints:["Every reverse move should bring the target closer to one."],code:`function solve(target) {
    if (target % 2 === 0) return target / 2;
    return target - 1;
}`,pythonCode:`def solve(target):
    if target % 2 == 0:
        return target // 2
    return target - 1`,englishPseudocode:{javascript:`FUNCTION Work one score move backward with target
    If the target is even, undo a double by halving it.
    Otherwise undo an increment by taking away one.`,python:`FUNCTION Work one score move backward with target
    If the target is even, undo a double by halving it.
    Otherwise undo an increment by taking away one.`},walkthrough:`1. The target 7 is odd. A doubling cannot have made it.
2. Undo an increment. Return 6.`,pythonWalkthrough:`1. The target 7 is odd. A doubling cannot have made it.
2. Undo an increment. Return 6.`,explanation:"The even-target choice can be used to build a shortest route when doubling is unrestricted.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`target = 7
Output = 6`}],n=[{args:[7],want:6},{args:[8],want:4},{args:[2],want:1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
