const e=`A full window of width k slides one place to end at right. You receive its previous maximum candidates as indices in increasing index order, with strictly decreasing values. Return the candidate indices for the new window, oldest first. Keep the newer index on a tie. The first returned index identifies the new maximum.

**Examples**

\`\`\`text
nums = [10, 9, 2, 1, 7]
k = 4
right = 4
candidates = [0, 1, 2, 3]
Output = [1, 4]
\`\`\`

\`\`\`text
nums = [1, 6, 6]
k = 2
right = 2
candidates = [1]
Output = [2]
\`\`\`

\`\`\`text
nums = [3, 4]
k = 1
right = 1
candidates = [0]
Output = [1]
\`\`\``,n=[{title:"Update both ends of a maximum deque",intuition:"An old index can lose its place in two ways. The oldest can expire from the front. At the back, any value no larger than the newcomer will expire before that newcomer and can never win again.",approach:"Advance the front if its index has expired. Remove dominated indices from the back, append the arriving index, and return the active portion of the deque.",hints:["First ask who has left the window. Then ask which younger candidates the newcomer beats."],code:`function solve(nums, k, right, candidates) {
    const left = right - k + 1;
    let front = 0;
    if (candidates.length > 0 && candidates[0] < left) {
        front = 1;
    }
    while (candidates.length > front && nums[candidates.at(-1)] <= nums[right]) {
        candidates.pop();
    }
    candidates.push(right);
    return candidates.slice(front);
}`,pythonCode:`def solve(nums, k, right, candidates):
    left = right - k + 1
    front = 0
    if len(candidates) > 0 and candidates[0] < left:
        front = 1
    while len(candidates) > front and nums[candidates[-1]] <= nums[right]:
        candidates.pop()
    candidates.append(right)
    return candidates[front:]`,englishPseudocode:{javascript:`FUNCTION update both ends of a maximum deque
    Locate the first position in the new window
    Begin at the oldest saved candidate
    If that candidate has expired:
        Advance the front past it
    While the newest remaining candidate is no larger than the arriving value:
        Remove that candidate from the back
    Append the arriving index
    Return the candidates from the updated front onward`,python:`FUNCTION update both ends of a maximum deque
    Locate the first position in the new window
    Begin at the oldest saved candidate
    If that candidate has expired:
        Advance the front past it
    While the newest remaining candidate is no larger than the arriving value:
        Remove that candidate from the back
    Append the arriving index
    Return the candidates from the updated front onward`},walkthrough:`The old window in [10, 9, 2, 1, 7] covered indices 0 through 3, with candidates [0, 1, 2, 3]. Index 4 arrives with value 7.
The new width-four window starts at 1. Index 0 expires, leaving active indices [1, 2, 3].
At the back, remove index 3 because 1 is below 7, then remove index 2 because 2 is below 7.
Index 1 holds 9, so it remains. Append index 4 and return [1, 4]. The front still identifies 9 as the maximum.`,pythonWalkthrough:`The old window in [10, 9, 2, 1, 7] covered indices 0 through 3, with candidates [0, 1, 2, 3]. Index 4 arrives with value 7.
The new width-four window starts at 1. Index 0 expires, leaving active indices [1, 2, 3].
At the back, remove index 3 because 1 is below 7, then remove index 2 because 2 is below 7.
Index 1 holds 9, so it remains. Append index 4 and return [1, 4]. The front still identifies 9 as the maximum.`,explanation:"Only one old position leaves on a single slide. Among live candidates, older larger values can still supply the maximum and newer smaller values can take over later. This exercise copies the active indices once as its output. In a full scan, keep the front position and read the maximum there after each update.",timeComplexity:"O(K)",spaceComplexity:"O(K)",variables:{K:"Window width. Space includes the returned candidate indices."},example:`nums = [10, 9, 2, 1, 7]
k = 4
right = 4
candidates = [0, 1, 2, 3]
Output = [1, 4]`}],t=[{args:[[10,9,2,1,7],4,4,[0,1,2,3]],want:[1,4]},{args:[[1,6,6],2,2,[1]],want:[2]},{args:[[3,4],1,1,[0]],want:[1]},{args:[[2,7,1,0],3,3,[1,2]],want:[1,2,3]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
