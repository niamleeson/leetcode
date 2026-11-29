const e=`For a nonempty array, total, smallest and largest are respectively its total sum, minimum nonempty subarray sum, and maximum nonempty subarray sum. Return the best circular nonempty sum.

**Examples**

\`\`\`text
total = -4
smallest = -4
largest = -1
Output = -1
\`\`\`

\`\`\`text
total = 7
smallest = -3
largest = 7
Output = 10
\`\`\`

\`\`\`text
total = 0
smallest = 0
largest = 0
Output = 0
\`\`\``,t=[{title:"Keep a nonempty circular stretch",intuition:"If every value is negative, deleting the entire array would appear to give zero and leave no selection.",approach:"When the highest ordinary stretch is negative, keep it. Return the better legal sum.",hints:["What happens if every value is negative?"],code:`function solve(total, smallest, largest) {
    if (largest < 0) return largest;
    return Math.max(largest, total - smallest);
}`,pythonCode:`def solve(total, smallest, largest):
    if largest < 0:
        return largest
    return max(largest, total - smallest)`,englishPseudocode:{javascript:`FUNCTION Keep a nonempty circular stretch
    When the highest ordinary stretch is negative, keep it.
    Otherwise compare the highest ordinary stretch with the two ends left after dropping the lowest stretch.
    Return the better legal sum.`,python:`FUNCTION Keep a nonempty circular stretch
    When the highest ordinary stretch is negative, keep it.
    Otherwise compare the highest ordinary stretch with the two ends left after dropping the lowest stretch.
    Return the better legal sum.`},walkthrough:`For [−3, −1], total and smallest are both −4.
Skipping everything gives an illegal empty sum of 0.
The best real selection is [−1], so return −1.`,pythonWalkthrough:`For [−3, −1], total and smallest are both −4.
Skipping everything gives an illegal empty sum of 0.
The best real selection is [−1], so return −1.`,explanation:"When a nonnegative value exists, the ordinary candidate is at least zero and already legal. The empty candidate can never improve it.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = -4
smallest = -4
largest = -1
Output = -1`}],n=[{args:[-4,-4,-1],want:-1},{args:[7,-3,7],want:10},{args:[0,0,0],want:0}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
