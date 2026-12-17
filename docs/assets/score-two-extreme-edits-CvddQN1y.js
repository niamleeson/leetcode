const e="Write `solve(ordered)` for an ascending sorted array of at least three integers. Keep all but two positions and minimize the range of the kept values. Return three candidate ranges in this order: discard two lowest, discard one at each end, discard two highest.\n\n**Examples**\n\n```text\nordered = [1,5,6,7,30]\nOutput = [24,2,5]\n```\n\n```text\nordered = [4,4,10]\nOutput = [0,0,0]\n```",n={question:"Where can two discarded positions shrink the interval containing everything you keep?",answer:"Only discarding a current endpoint can move that endpoint. The three allocations of two discards between the ends cover the narrowest possible interval."},r=[{title:"Price the three choices of extremes",intuition:"Once the endpoints of a retained sorted block are known, its range costs one subtraction.",approach:"Use zero-based indices to locate the surviving first and last values in each of the three cases.",hints:["After dropping the first two entries, which value becomes the minimum?","Can you keep a narrow interval while skipping a value inside it instead of dropping an outside value?"],explanation:"Keeping n − 2 values in an interval means that interval contains at least one contiguous sorted block of n − 2 entries. There are just three starting positions for such blocks.",code:`function solve(ordered) {
    const n = ordered.length;
    return [ordered[n - 1] - ordered[2],
            ordered[n - 2] - ordered[1],
            ordered[n - 3] - ordered[0]];
}`,pythonCode:`def solve(ordered):
    return [ordered[-1] - ordered[2],
            ordered[-2] - ordered[1],
            ordered[-3] - ordered[0]]`,englishPseudocode:{javascript:`FUNCTION price the three choices of extremes
    Subtract the surviving low value from the surviving high value for each choice
    Return the three ranges in the requested order`,python:`FUNCTION price the three choices of extremes
    Subtract the surviving low value from the surviving high value for each choice
    Return the three ranges in the requested order`},walkthrough:`1. For [1, 5, 6, 7, 30], discarding 1 and 5 leaves range 30 − 6 = 24.
2. Dropping 1 and 30 gives 7 − 5 = 2. Dropping 7 and 30 gives 6 − 1 = 5. Return [24, 2, 5].`,pythonWalkthrough:`1. For [1, 5, 6, 7, 30], discarding 1 and 5 leaves range 30 − 6 = 24.
2. Dropping 1 and 30 gives 7 − 5 = 2. Dropping 7 and 30 gives 6 − 1 = 5. Return [24, 2, 5].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`ordered = [1,5,6,7,30]
Output = [24,2,5]`}],t=[{args:[[1,5,6,7,30]],want:[24,2,5]},{args:[[4,4,10]],want:[0,0,0]},{args:[[-8,-1,0,6]],want:[6,1,7]}],o={descriptionMarkdown:e,designCheck:n,solutions:r,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as designCheck,r as solutions};
