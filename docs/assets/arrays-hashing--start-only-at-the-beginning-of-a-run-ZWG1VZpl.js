const e="Return the values in a list of distinct integers whose predecessor is absent. Preserve input order.\n\n**Examples**\n\n```text\nnums = [5, 2, 6, 3]\nOutput = [5, 2]\n```\n\n```text\nnums = []\nOutput = []\n```",n=[{title:"Start only at the beginning of a run",intuition:"A run of consecutive integers has exactly one value with no immediate predecessor.",approach:"Remember all input values in a set. Return the collected starts.",hints:["Ask about the previous integer, whatever its array position."],code:`function solve(nums) {
    const present = new Set(nums);
    const starts = [];
    for (const value of nums) {
        if (!present.has(value - 1)) starts.push(value);
    }
    return starts;
}`,pythonCode:`def solve(nums):
    present = set(nums)
    starts = []
    for value in nums:
        if value - 1 not in present:
            starts.append(value)
    return starts`,englishPseudocode:{javascript:`FUNCTION start only at the beginning of a run
    Remember all input values in a set
    Visit the values in input order
        If the immediately preceding integer is absent, collect this value
    Return the collected starts`,python:`FUNCTION start only at the beginning of a run
    Remember all input values in a set
    Visit the values in input order
        If the immediately preceding integer is absent, collect this value
    Return the collected starts`},walkthrough:`For [5, 2, 6, 3], the membership set contains all four values.
5 has no 4, and 2 has no 1. Collect both.
6 has 5, and 3 has 2. Return [5, 2].`,pythonWalkthrough:`For [5, 2, 6, 3], the membership set contains all four values.
5 has no 4, and 2 has no 1. Collect both.
6 has 5, and 3 has 2. Return [5, 2].`,explanation:"Growing runs only from their starts avoids scanning suffixes of the same run again and again.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of distinct input values. Hash operations take expected constant time."},example:`nums = [5, 2, 6, 3]
Output = [5, 2]`}],t=[{args:[[5,2,6,3]],want:[5,2]},{args:[[]],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
