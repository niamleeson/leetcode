const e=`Write \`solve(total, prefix, n, i)\`. These are exact nonnegative sums of an n-element array: total includes everything and prefix includes indices 0 through i. Use 0 ≤ i < n. Return the absolute difference between the two floor averages at this split. The right average is 0 for an empty suffix. Assume total ≤ 10,000,000,000.

**Examples**

\`\`\`text
total = 14
prefix = 5
n = 5
i = 2
Output = 3
\`\`\`

\`\`\`text
total = 9
prefix = 9
n = 4
i = 3
Output = 2
\`\`\``,t=[{title:"Compute the score at one split",intuition:"Indices 0 through i contribute i + 1 values. All other values belong to the suffix, whose sum is available by subtraction.",approach:"Divide each side’s sum by its own count, rounding down. Use zero directly if the suffix is empty. Subtract the rounded values and take the absolute difference.",hints:["Has the element at index i already been counted in the left sum?","What are the sum and count of the right side at the final index?"],code:`function solve(total, prefix, n, i) {
    const left = Math.floor(prefix / (i + 1));
    const rightCount = n - i - 1;
    const right = rightCount === 0 ? 0 : Math.floor((total - prefix) / rightCount);
    return Math.abs(left - right);
}`,pythonCode:`def solve(total, prefix, n, i):
    left = prefix // (i + 1)
    right_count = n - i - 1
    right = 0 if right_count == 0 else (total - prefix) // right_count
    return abs(left - right)`,englishPseudocode:{javascript:`FUNCTION compute the score at one split
    Compute the left floor average using i + 1 values.
    Subtract the prefix sum and its count from the full totals.
    Use zero for the average when the right count is zero. Otherwise floor its average.
    Return the absolute difference between the rounded averages.`,python:`FUNCTION compute the score at one split
    Compute the left floor average using i + 1 values.
    Subtract the prefix sum and its count from the full totals.
    Use zero for the average when the right count is zero. Otherwise floor its average.
    Return the absolute difference between the rounded averages.`},walkthrough:"With total = 14, prefix = 5, n = 5 and i = 2, the left average is floor(5 / 3) = 1. The right has sum 9 in two cells, giving floor(9 / 2) = 4. Return |1 − 4| = 3.",pythonWalkthrough:"With total = 14, prefix = 5, n = 5 and i = 2, the left average is floor(5 / 3) = 1. The right has sum 9 in two cells, giving floor(9 / 2) = 4. Return |1 − 4| = 3.",explanation:"The prefix and suffix partition all n elements. Computing the right sum by subtraction takes constant time per split and avoids revisiting any input value.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 14
prefix = 5
n = 5
i = 2
Output = 3`}],n=[{args:[14,5,5,2],want:3},{args:[9,9,4,3],want:2},{args:[0,0,1,0],want:0},{args:[6,3,4,1],want:0},{args:[5,1,2,0],want:3},{args:[1e10,99999e5,1e5,99998],want:0}],i={question:"For left mean 1.75 and right mean 2.25, how can you get the required score?",answer:"Round each side down first. The rounded means are 1 and 2, so the score is 1. Flooring their difference of 0.5 would give 0."},o={descriptionMarkdown:e,solutions:t,cases:n,designCheck:i};export{n as cases,o as default,e as descriptionMarkdown,i as designCheck,t as solutions};
