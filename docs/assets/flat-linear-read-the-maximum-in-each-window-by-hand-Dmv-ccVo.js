const e=`Return the largest value in each complete positive-width window, from left to right. Inspect every entry of each window for this exercise.

**Examples**

\`\`\`text
nums = [-3, -1, -2]
width = 2
Output = [-1, -1]
\`\`\`

\`\`\`text
nums = [4]
width = 2
Output = []
\`\`\``,n=[{title:"Read the maximum in each window by hand",intuition:"Rescanning each short window establishes which values the faster method must return.",approach:"For every start whose window fits. Return the saved readings.",hints:["Which entry should be the initial maximum if every value is negative?"],code:`function solve(nums, width) {
    const out = [];
    for (let left = 0; left < nums.length - width + 1; left++) {
        let best = nums[left];
        for (let j = left + 1; j < left + width; j++) {
            best = Math.max(best, nums[j]);
        }
        out.push(best);
    }
    return out;
}`,pythonCode:`def solve(nums, width):
    out = []
    for left in range(len(nums) - width + 1):
        best = nums[left]
        for j in range(left + 1, left + width):
            best = max(best, nums[j])
        out.append(best)
    return out`,englishPseudocode:{javascript:`FUNCTION read the maximum in each window by hand
    For every start whose window fits:
        Use the first entry as the provisional maximum
        Inspect each later entry and keep the larger reading
        Save the maximum for that window
    Return the saved readings`,python:`FUNCTION read the maximum in each window by hand
    For every start whose window fits:
        Use the first entry as the provisional maximum
        Inspect each later entry and keep the larger reading
        Save the maximum for that window
    Return the saved readings`},walkthrough:`1. For [−3,−1,−2] and width 2, compare −3 with −1 and record −1.
2. For the second window compare −1 with −2 and again record −1.
3. Return [−1,−1].`,pythonWalkthrough:`1. For [−3,−1,−2] and width 2, compare −3 with −1 and record −1.
2. For the second window compare −1 with −2 and again record −1.
3. Return [−1,−1].`,explanation:"Repeating a comparison across overlapping windows costs time but provides an independent baseline.",timeComplexity:"O(W K + 1)",spaceComplexity:"O(W)",variables:{W:"number of complete windows",K:"window width"},example:`nums = [-3, -1, -2]
width = 2
Output = [-1, -1]`}],t=[{args:[[-3,-1,-2],2],want:[-1,-1]},{args:[[4],2],want:[]},{args:[[3],1],want:[3]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
