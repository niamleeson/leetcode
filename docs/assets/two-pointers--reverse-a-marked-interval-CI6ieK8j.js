const e=`Given a list and valid inclusive left and right indices, reverse only that interval in place and return the list.

**Examples**

\`\`\`text
nums = [1, 2, 3, 4, 5, 6]
left = 1
right = 4
Output = [1, 5, 4, 3, 2, 6]
\`\`\`

\`\`\`text
nums = [9]
left = 0
right = 0
Output = [9]
\`\`\``,t=[{title:"Reverse a marked interval",intuition:"After the end pair trades places, both end values are final. Only the smaller interval between them remains.",approach:"While the interval has two distinct ends. Return the list.",hints:["A middle value with no partner already belongs where it is."],code:`function solve(nums, left, right) {
    while (left < right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
        left += 1;
        right -= 1;
    }
    return nums;
}`,pythonCode:`def solve(nums, left, right):
    while left < right:
        nums[left], nums[right] = nums[right], nums[left]
        left += 1
        right -= 1
    return nums`,englishPseudocode:{javascript:`FUNCTION reverse a marked interval
    While the interval has two distinct ends:
        Exchange the values at those ends
        Move both ends inward
    Return the list`,python:`FUNCTION reverse a marked interval
    While the interval has two distinct ends:
        Exchange the values at those ends
        Move both ends inward
    Return the list`},walkthrough:`Start with [1, 2, 3, 4, 5, 6] and interval 1 through 4.
Swap 2 and 5 to get [1, 5, 3, 4, 2, 6].
Swap 3 and 4 to get [1, 5, 4, 3, 2, 6]. The pointers cross. Return the list.`,pythonWalkthrough:`Start with [1, 2, 3, 4, 5, 6] and interval 1 through 4.
Swap 2 and 5 to get [1, 5, 3, 4, 2, 6].
Swap 3 and 4 to get [1, 5, 4, 3, 2, 6]. The pointers cross. Return the list.`,explanation:"No value outside the selected interval is touched. Each exchange finishes two positions.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"Number of positions in the selected interval."},example:`nums = [1, 2, 3, 4, 5, 6]
left = 1
right = 4
Output = [1, 5, 4, 3, 2, 6]`}],n=[{args:[[1,2,3,4,5,6],1,4],want:[1,5,4,3,2,6]},{args:[[9],0,0],want:[9]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
