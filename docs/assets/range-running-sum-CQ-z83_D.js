const t="Given nums, return the total up to and including each element, in the original order.\n\n**Examples**\n\n```text\nnums = [1, 2, 3, 4]\nOutput = [1, 3, 6, 10]\n```\n\n```text\nnums = [3, -3, 2]\nOutput = [3, 0, 2]\n```",n=[{title:"Record the total after each value",intuition:"The previous exercise saved one running total. Apply the same update once per input value.",hints:["If the next number is negative, does the total still belong in the output?"],approach:"Begin with a total of zero. Add each number and append the updated total before proceeding.",code:`var runningSum = function(nums) {
    let total = 0;
    const out = [];
    for (const num of nums) {
        total += num;
        out.push(total);
    }
    return out;
};`,pythonCode:`class Solution:
    def runningSum(self, nums):
        total = 0
        out = []
        for num in nums:
            total += num
            out.append(total)
        return out`,englishPseudocode:{javascript:`FUNCTION record running sums
    Start with zero and an empty history
    For each number in order:
        Add the number to the current total
        Record that total as the next answer
    Return the history`,python:`FUNCTION record running sums
    Start with zero and an empty history
    For each number in order:
        Add the number to the current total
        Record that total as the next answer
    Return the history`},walkthrough:`Read [1, 2, 3, 4].
Start with total 0 and history [].
Read 1: total 1, history [1].
Read 2: total 3, history [1, 3].
Read 3: total 6, history [1, 3, 6].
Read 4: total 10, history [1, 3, 6, 10]. Return the history.`,pythonWalkthrough:`Read [1, 2, 3, 4].
Start with total 0 and history [].
Read 1: total 1, history [1].
Read 2: total 3, history [1, 3].
Read 3: total 6, history [1, 3, 6].
Read 4: total 10, history [1, 3, 6, 10]. Return the history.`,explanation:"After each visit, the total includes every number read so far and the history has one entry for every visited position.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of input values"},example:`nums = [1, 2, 3, 4]
Output = [1, 3, 6, 10]`}],e=[{args:[[1,2,3,4]],want:[1,3,6,10]},{args:[[3,-3,2]],want:[3,0,2]},{args:[[0]],want:[0]}],o="runningSum",a={descriptionMarkdown:t,solutions:n,cases:e,entryPoint:o};export{e as cases,a as default,t as descriptionMarkdown,o as entryPoint,n as solutions};
