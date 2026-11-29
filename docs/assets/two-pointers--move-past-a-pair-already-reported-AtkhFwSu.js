const e=`In a sorted array, distinct valid left and right indices point to a pair just reported. Return the next two pointer positions after consuming their endpoint value runs, using the same cross-over behavior as two-pointer 3Sum.

**Examples**

\`\`\`text
nums = [-2, 0, 0, 2, 2]
left = 1
right = 4
Output = [3, 2]
\`\`\`

\`\`\`text
nums = [-4, 0, 1, 3, 4]
left = 1
right = 4
Output = [2, 3]
\`\`\``,t=[{title:"Move past a pair already reported",intuition:"Equal values at distinct positions still describe the same value combination for a fixed anchor.",approach:"Skip the neighboring copies of each matched value, then move beyond the pair.",hints:["A successful match must advance both pointers before the next search."],code:`function solve(nums, left, right) {
    while (left < right && nums[left] === nums[left + 1]) {
        left += 1;
    }
    while (left < right && nums[right] === nums[right - 1]) {
        right -= 1;
    }
    return [left + 1, right - 1];
}`,pythonCode:`def solve(nums, left, right):
    while left < right and nums[left] == nums[left+1]:
        left += 1
    while left < right and nums[right] == nums[right-1]:
        right -= 1
    return [left+1,right-1]`,englishPseudocode:{javascript:`FUNCTION retire a reported value pair
    Skip equal copies beside the left endpoint
    Skip equal copies beside the right endpoint while the pointers are apart
    Consume both reported endpoint values
    Return the next two candidate positions`,python:`FUNCTION retire a reported value pair
    Skip equal copies beside the left endpoint
    Skip equal copies beside the right endpoint while the pointers are apart
    Consume both reported endpoint values
    Return the next two candidate positions`},walkthrough:`1. For [-2,0,0,2,2], the fixed value is −2. Pair positions 1 and 4 report [0,2].
2. Move through zeros to index 2 and through twos to index 3.
3. Consume both runs and return [3,2]. Crossed endpoints mean this anchor has no remaining pair.`,pythonWalkthrough:`1. For [-2,0,0,2,2], the fixed value is −2. Pair positions 1 and 4 report [0,2].
2. Move through zeros to index 2 and through twos to index 3.
3. Consume both runs and return [3,2]. Crossed endpoints mean this anchor has no remaining pair.`,explanation:"Searching again from unchanged equal endpoints would report the same value combination multiple times.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input elements."},example:`nums = [-2, 0, 0, 2, 2]
left = 1
right = 4
Output = [3, 2]`}],n=[{args:[[-2,0,0,2,2],1,4],want:[3,2]},{args:[[-4,0,1,3,4],1,4],want:[2,3]}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
