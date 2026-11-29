const e="Scan integers from left to right. Return the index of the first value already seen, or −1 if all values are distinct.\n\n**Examples**\n\n```text\nnums = [8, 5, 8]\nOutput = 2\n```\n\n```text\nnums = []\nOutput = -1\n```\n\n```text\nnums = [4, 3]\nOutput = -1\n```",n=[{title:"Find the first repeated integer",intuition:"Membership can answer a question about all earlier positions at once.",approach:"Begin with no earlier values. Return minus one if the scan ends.",hints:["Ask about the current value before inserting it."],code:`function solve(nums) {
    const seen = new Set();
    for (let i = 0; i < nums.length; i++) {
        const value = nums[i];
        if (seen.has(value)) return i;
        seen.add(value);
    }
    return -1;
}`,pythonCode:`def solve(nums):
    seen = set()
    for i in range(len(nums)):
        value = nums[i]
        if value in seen:
            return i
        seen.add(value)
    return -1`,englishPseudocode:{javascript:`FUNCTION find the first repeated integer
    Begin with no earlier values
    For each position in order:
        If its value was seen earlier, return this position
        Otherwise remember the value
    Return minus one if the scan ends`,python:`FUNCTION find the first repeated integer
    Begin with no earlier values
    For each position in order:
        If its value was seen earlier, return this position
        Otherwise remember the value
    Return minus one if the scan ends`},walkthrough:`Start with no values.
At 0 remember 8. At 1 remember 5.
At 2 find 8 already present. Return 2.`,pythonWalkthrough:`Start with no values.
At 0 remember 8. At 1 remember 5.
At 2 find 8 already present. Return 2.`,explanation:"Immediately before a lookup, the set describes exactly the preceding positions. The first successful lookup identifies the earliest repeated arrival.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of values. Hash operations take expected constant time."},example:`nums = [8, 5, 8]
Output = 2`}],t=[{args:[[8,5,8]],want:2},{args:[[]],want:-1},{args:[[4,3]],want:-1}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
