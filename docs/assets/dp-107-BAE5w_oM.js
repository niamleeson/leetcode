const n=`Return the start and end positions of a maximum-sum stretch. On [4, -8, 3, 2], the winning values are [3, 2], at zero-based positions 2 and 3.

Return zero-based inclusive positions in a nonempty array. Keep the first strict improvement on a tie.

**Examples**

\`\`\`text
nums = [4, -8, 3, 2]
Output = [2, 3]
\`\`\`

\`\`\`text
nums = [-3, -1]
Output = [1, 1]
\`\`\`

\`\`\`text
nums = [3, -3, 3]
Output = [0, 0]
\`\`\``,e=[{title:"Return the winning stretch",intuition:"A negative prefix only lowers the next sum. Reset the candidate start when that happens. Copy the candidate bounds only when they beat the best.",approach:"Update the candidate start whenever a negative running stretch is discarded. Copy its endpoints when the total breaks the record.",hints:["At what moment does a new candidate start replace the previous one?"],code:`function solve(nums) {
    let ending = nums[0];
    let best = ending;
    let start = 0;
    let lo = 0;
    let hi = 0;
    for (let i = 1; i < nums.length; i++) {
        if (ending < 0) {
            start = i;
            ending = nums[i];
        } else {
            ending += nums[i];
        }
        if (ending > best) {
            best = ending;
            lo = start;
            hi = i;
        }
    }
    return [lo, hi];
}`,pythonCode:`def solve(nums):
    ending = nums[0]
    best = ending
    start = 0
    lo = 0
    hi = 0
    for i in range(1, len(nums)):
        if ending < 0:
            start = i
            ending = nums[i]
        else:
            ending += nums[i]
        if ending > best:
            best = ending
            lo = start
            hi = i
    return [lo, hi]`,englishPseudocode:{javascript:`FUNCTION return the inclusive endpoints of a maximum-sum stretch
    Start both stretches at the first value
    For each later position:
        If the preceding ending sum is negative, start here
        Otherwise extend the current stretch
        When this sum beats the record, save both endpoints
    Return the saved positions`,python:`FUNCTION return the inclusive endpoints of a maximum-sum stretch
    Start both stretches at the first value
    For each later position:
        If the preceding ending sum is negative, start here
        Otherwise extend the current stretch
        When this sum beats the record, save both endpoints
    Return the saved positions`},walkthrough:`1. Start at 4 with best bounds [0,0].
2. At -8 extend to -4, keeping the best.
3. Before 3 the ending sum is negative, so restart at index 2 with sum 3.
4. Extend to 2 at index 3, reaching sum 5 and saving [2,3].
5. Return [2,3].`,pythonWalkthrough:`1. Start at 4 with best bounds [0,0].
2. At -8 extend to -4, keeping the best.
3. Before 3 the ending sum is negative, so restart at index 2 with sum 3.
4. Extend to 2 at index 3, reaching sum 5 and saving [2,3].
5. Return [2,3].`,explanation:"Candidate bounds may change later even if the winning bounds stay fixed. Separate bounds let the scan return the correct earlier stretch.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input values."},example:`nums = [4, -8, 3, 2]
Output = [2, 3]`}],t=[{args:[[4,-8,3,2]],want:[2,3]},{args:[[-3,-1]],want:[1,1]},{args:[[3,-3,3]],want:[0,0]}],s={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,s as default,n as descriptionMarkdown,e as solutions};
