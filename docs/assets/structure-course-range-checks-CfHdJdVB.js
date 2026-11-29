const e=`Given an integer list nums and valid inclusive intervals [left,right], return one sum per interval. Build the prefix table from the supplied readings.

**Examples**

\`\`\`text
nums = [3, -2, 5]
ranges = [[1, 2], [0, 0]]
Output = [3, 3]
\`\`\`

\`\`\`text
nums = []
ranges = []
Output = []
\`\`\``,t=[{title:"Answer interval totals from the original readings",intuition:"A boundary table records what came before each position, including the boundary after the final reading.",hints:["Which boundary includes the rightmost requested reading?"],approach:"Create the prefix totals once, then use two boundary lookups per query.",explanation:"The common part before the range cancels, including when some readings are negative.",code:`function solve(nums, ranges) {
    const prefix = [0];
    for (const v of nums) prefix.push(prefix[prefix.length - 1] + v);
    return ranges.map(([left, right]) => prefix[right + 1] - prefix[left]);
}`,pythonCode:`def solve(nums, ranges):
    prefix = [0]
    for value in nums:
        prefix.append(prefix[-1] + value)
    return [prefix[right + 1] - prefix[left] for left, right in ranges]`,englishPseudocode:{javascript:`FUNCTION answer interval totals from the original readings
    Save zero before any reading
    Scan the readings, saving the total after each one
    For each inclusive interval:
        Start with the total just past its right end
        Remove the total before its left end
    Return all interval totals`,python:`FUNCTION answer interval totals from the original readings
    Save zero before any reading
    Scan the readings, saving the total after each one
    For each inclusive interval:
        Start with the total just past its right end
        Remove the total before its left end
    Return all interval totals`},walkthrough:"For [3,−2,5], store [0,3,1,6]. For [1,2], remove 3 from 6 to get 3. For [0,0], remove 0 from 3 to get 3. Return [3,3].",pythonWalkthrough:"For [3,−2,5], store [0,3,1,6]. For [1,2], remove 3 from 6 to get 3. For [0,0], remove 0 from 3 to get 3. Return [3,3].",timeComplexity:"O(N + Q)",spaceComplexity:"O(N + Q)",variables:{N:"number of readings",Q:"number of range sums returned"},example:`nums = [3, -2, 5]
ranges = [[1, 2], [0, 0]]
Output = [3, 3]`}],n=[{args:[[3,-2,5],[[1,2],[0,0]]],want:[3,3]},{args:[[],[]],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
