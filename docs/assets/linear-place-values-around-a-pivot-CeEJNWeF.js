const e=`Arrange the values from nums into a smaller-than-pivot group, an equal group, then a greater group. Preserve original order within each group.

**Examples**

\`\`\`text
nums = [4, 2, 3, 2]
pivot = 3
Output = [2, 2, 3, 4]
\`\`\`

\`\`\`text
nums = [5, 1, 4, 2]
pivot = 3
Output = [1, 2, 5, 4]
\`\`\``,n=[{title:"Place values around a pivot",intuition:"Comparing a value to one pivot identifies the only group it belongs in.",approach:"Append values to three buckets and concatenate the buckets in order.",hints:["Should repeated copies of the pivot appear on both sides?"],code:`function solve(nums, pivot) {
    const lower = [], equal = [], higher = [];
    for (const n of nums) {
        if (n < pivot) lower.push(n);
        else if (n > pivot) higher.push(n);
        else equal.push(n);
    }
    return lower.concat(equal, higher);
}`,pythonCode:`def solve(nums, pivot):
    lower, equal, higher = [], [], []
    for n in nums:
        if n < pivot:
            lower.append(n)
        elif n > pivot:
            higher.append(n)
        else:
            equal.append(n)
    return lower + equal + higher`,englishPseudocode:{javascript:`FUNCTION place values around a pivot
    Prepare three empty groups
    For every value:
        Put it in the lower, equal, or higher group according to the pivot
    Return the three groups together from lower to higher`,python:`FUNCTION place values around a pivot
    Prepare three empty groups
    For every value:
        Put it in the lower, equal, or higher group according to the pivot
    Return the three groups together from lower to higher`},walkthrough:`1. For [4, 2, 3, 2] and pivot 3, put 4 in higher, 2 in lower, 3 in equal, and the final 2 in lower.
2. Read the groups to get [2, 2, 3, 4].`,pythonWalkthrough:`1. For [4, 2, 3, 2] and pivot 3, put 4 in higher, 2 in lower, 3 in equal, and the final 2 in lower.
2. Read the groups to get [2, 2, 3, 4].`,explanation:"Every value goes to exactly one group. Their group order locates the pivot’s sorted rank interval.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of values"},example:`nums = [4, 2, 3, 2]
pivot = 3
Output = [2, 2, 3, 4]`}],o=[{args:[[4,2,3,2],3],want:[2,2,3,4]},{args:[[5,1,4,2],3],want:[1,2,5,4]},{args:[[],1],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
