const t=`Run the same problem on [-5, -2, -7]. Choose the starting best so the answer is -2.

The input array contains at least one integer.

**Examples**

\`\`\`text
nums = [-5, -2, -7]
Output = -2
\`\`\`

\`\`\`text
nums = [-4]
Output = -4
\`\`\`

\`\`\`text
nums = [0, -2]
Output = 0
\`\`\``,e=[{title:"Require a nonempty answer",intuition:"The result must contain at least one value. Seeding both totals with the first actual value keeps an all-negative input from incorrectly returning zero.",approach:"Use the first number to initialize both totals, then apply the same extend-or-restart rule to each following number.",hints:["What actual input value would justify starting the best total at zero?"],code:`function solve(nums) {
    let ending = nums[0];
    let best = ending;
    for (let i = 1; i < nums.length; i++) {
        ending = Math.max(nums[i], ending + nums[i]);
        best = Math.max(best, ending);
    }
    return best;
}`,pythonCode:`def solve(nums):
    ending = nums[0]
    best = ending
    for i in range(1, len(nums)):
        ending = max(nums[i], ending + nums[i])
        best = max(best, ending)
    return best`,englishPseudocode:{javascript:`FUNCTION find the maximum nonempty stretch
    Start both totals from the first actual number
    For each later value:
        Keep the better of starting here or continuing the preceding stretch
        Save an improvement over the best nonempty stretch
    Return the best sum`,python:`FUNCTION find the maximum nonempty stretch
    Start both totals from the first actual number
    For each later value:
        Keep the better of starting here or continuing the preceding stretch
        Save an improvement over the best nonempty stretch
    Return the best sum`},walkthrough:`1. Start at -5. Both totals are -5.
2. At -2 compare -2 and -7. The ending sum and best become -2.
3. At -7 compare -7 and -9. The ending sum is -7 and best stays -2.
4. Return -2.`,pythonWalkthrough:`1. Start at -5. Both totals are -5.
2. At -2 compare -2 and -7. The ending sum and best become -2.
3. At -7 compare -7 and -9. The ending sum is -7 and best stays -2.
4. Return -2.`,explanation:"A nonempty stretch on an all-negative input has a negative sum. Starting at a real element ensures every saved candidate is a legal answer.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input values."},example:`nums = [-5, -2, -7]
Output = -2`}],n=[{args:[[-5,-2,-7]],want:-2},{args:[[-4]],want:-4},{args:[[0,-2]],want:0}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
