const n=`The current scan value is zero. Slots before low are zeros; slots from low up to but excluding scan contain ones. Swap this zero into the low region. Return [array,new low,new scan].

**Examples**

\`\`\`text
nums = [0, 1, 1, 0, 2]
low = 1
scan = 3
Output = [[0, 0, 1, 1, 2], 2, 4]
\`\`\`

\`\`\`text
nums = [0, 1]
low = 0
scan = 0
Output = [[0, 1], 1, 1]
\`\`\``,e=[{title:"Move a zero to the low region",intuition:"Everything between the low boundary and the scanner is already classified as one. A swap within a single slot is also safe.",approach:"Grow the low region and advance the scanner together.",hints:["Where did the replacement come from: the known middle or the unknown suffix?"],code:`function solve(nums, low, scan) {
    let middle = nums[low];
    nums[low] = nums[scan];
    nums[scan] = middle;
    return [nums, low + 1, scan + 1];
}`,pythonCode:`def solve(nums, low, scan):
    middle = nums[low]
    nums[low] = nums[scan]
    nums[scan] = middle
    return [nums,low+1,scan+1]`,englishPseudocode:{javascript:`FUNCTION grow the zero region
    Exchange the observed zero with the first position after the known zeros
    Count one more zero
    Advance the scanner because its replacement was already classified
    Return the array and both new boundaries`,python:`FUNCTION grow the zero region
    Exchange the observed zero with the first position after the known zeros
    Count one more zero
    Advance the scanner because its replacement was already classified
    Return the array and both new boundaries`},walkthrough:`1. In [0,1,1,0,2], low is 1 and scan is 3.
2. Swap slots 1 and 3, placing zero at 1 and a known one at 3.
3. Return [[0,0,1,1,2],2,4].`,pythonWalkthrough:`1. In [0,1,1,0,2], low is 1 and scan is 3.
2. Swap slots 1 and 3, placing zero at 1 and a known one at 3.
3. Return [[0,0,1,1,2],2,4].`,explanation:"A high-end swap can bring an uninspected value to the scanner; a low-end swap cannot. Those two branches therefore move the scanner differently.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`nums = [0, 1, 1, 0, 2]
low = 1
scan = 3
Output = [[0, 0, 1, 1, 2], 2, 4]`}],o=[{args:[[0,1,1,0,2],1,3],want:[[0,0,1,1,2],2,4]},{args:[[0,1],0,0],want:[[0,1],1,1]}],a={descriptionMarkdown:n,solutions:e,cases:o};export{o as cases,a as default,n as descriptionMarkdown,e as solutions};
