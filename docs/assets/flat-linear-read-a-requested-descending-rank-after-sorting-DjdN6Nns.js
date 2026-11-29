const e=`Given a nonempty integer row and a valid one-based rank k, return the kth largest value. Each duplicate occupies its own rank. Sort in ascending order before looking up the answer.

**Examples**

\`\`\`text
nums = [6, 1, 6, 4]
k = 3
Output = 4
\`\`\`

\`\`\`text
nums = [2]
k = 1
Output = 2
\`\`\``,t=[{args:[[6,1,6,4],3],want:4},{args:[[2],1],want:2}],n=[{title:"Read a requested descending rank after sorting",intuition:"The largest value occupies the last slot, and each additional rank moves one position left.",approach:"Sort the numbers from smallest to largest. Starting just past the largest value, move left by the requested rank. Return the value at that position.",hints:["Does the first rank use index equal to the length, or one before it?"],code:`function solve(nums, k) {
    let ordered = nums.slice().sort((a, b) => a - b);
    return ordered[(ordered.length - k)];
}`,pythonCode:`def solve(nums, k):
    ordered = sorted(nums)
    return ordered[len(ordered) - k]`,englishPseudocode:{javascript:`FUNCTION read a requested descending rank after sorting
    Sort the numbers from smallest to largest
    Starting just past the largest value, move left by the requested rank
    Return the value at that position`,python:`FUNCTION read a requested descending rank after sorting
    Sort the numbers from smallest to largest
    Starting just past the largest value, move left by the requested rank
    Return the value at that position`},walkthrough:`1. Sort [6,1,6,4] into [1,4,6,6]. For the third largest, move left three slots from the end boundary at 4.
2. Index 1 holds 4. Return 4.`,pythonWalkthrough:`1. Sort [6,1,6,4] into [1,4,6,6]. For the third largest, move left three slots from the end boundary at 4.
2. Index 1 holds 4. Return 4.`,explanation:"Counting duplicate slots is necessary: both top ranks in the example have value six.",timeComplexity:"O(N log(N + 1))",spaceComplexity:"O(N)",variables:{N:"number of entries including the sorted copy"},example:`nums = [6, 1, 6, 4]
k = 3
Output = 4`}],r={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
