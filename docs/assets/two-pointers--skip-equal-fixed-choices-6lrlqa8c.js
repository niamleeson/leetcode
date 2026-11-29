const e=`Given sorted integers and a valid index, return the first later index whose value differs, or the array length if the run reaches the end.

**Examples**

\`\`\`text
nums = [-2, -2, -2, 3]
i = 0
Output = 3
\`\`\`

\`\`\`text
nums = [4, 4]
i = 1
Output = 2
\`\`\``,n=[{title:"Skip equal fixed choices",intuition:"Repeated fixed values create the same value combinations when the earlier copy has already been processed.",approach:"Remember the fixed value. Return the next different position or the end.",hints:["Keep the original value available while the cursor moves."],code:`function solve(nums, i) {
    const value = nums[i];
    i += 1;
    while (i < nums.length && nums[i] === value) {
        i += 1;
    }
    return i;
}`,pythonCode:`def solve(nums, i):
    value = nums[i]
    i += 1
    while i < len(nums) and nums[i] == value:
        i += 1
    return i`,englishPseudocode:{javascript:`FUNCTION skip equal fixed choices
    Remember the fixed value
    Move past the current position
    While another equal choice remains, advance again
    Return the next different position or the end`,python:`FUNCTION skip equal fixed choices
    Remember the fixed value
    Move past the current position
    While another equal choice remains, advance again
    Return the next different position or the end`},walkthrough:`Start at index 0 of [−2, −2, −2, 3].
Indices 1 and 2 also hold −2, so pass both.
Index 3 holds 3. Return 3.`,pythonWalkthrough:`Start at index 0 of [−2, −2, −2, 3].
Indices 1 and 2 also hold −2, so pass both.
Index 3 holds 3. Return 3.`,explanation:"Skipping a repeated outer choice removes duplicate answers. Distinct positions with equal values can still both participate inside a single combination.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of array entries."},example:`nums = [-2, -2, -2, 3]
i = 0
Output = 3`}],t=[{args:[[-2,-2,-2,3],0],want:3},{args:[[4,4],1],want:2}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
