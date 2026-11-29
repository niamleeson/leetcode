const t="Return all nonzero ticket numbers in their original order. Build the kept list as you scan.\n\n**Examples**\n\n```text\nnums = [0, 4, 0, 7]\nOutput = [4, 7]\n```\n\n```text\nnums = [0, 0]\nOutput = []\n```",e=[{title:"Drop the zero tickets",intuition:"The read position sees every ticket, while the output grows only when a ticket qualifies.",approach:"Append each nonzero value to an initially empty list.",hints:["Which positions affect the output length?"],code:`function solve(nums) {
    const kept = [];
    for (const n of nums) {
        if (n !== 0) kept.push(n);
    }
    return kept;
}`,pythonCode:`def solve(nums):
    kept = []
    for n in nums:
        if n != 0:
            kept.append(n)
    return kept`,englishPseudocode:{javascript:`FUNCTION drop the zero tickets
    Start with no kept tickets
    For each ticket:
        If the number is nonzero, add it to the end of the kept tickets
    Return the kept tickets`,python:`FUNCTION drop the zero tickets
    Start with no kept tickets
    For each ticket:
        If the number is nonzero, add it to the end of the kept tickets
    Return the kept tickets`},walkthrough:`1. Scan [0, 4, 0, 7].
2. Ignore zero, keep 4, ignore zero, keep 7.
3. Return [4, 7].`,pythonWalkthrough:`1. Scan [0, 4, 0, 7].
2. Ignore zero, keep 4, ignore zero, keep 7.
3. Return [4, 7].`,explanation:"Scanning from left to right preserves the order of all tickets that qualify.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of tickets"},example:`nums = [0, 4, 0, 7]
Output = [4, 7]`}],n=[{args:[[0,4,0,7]],want:[4,7]},{args:[[0,0]],want:[]},{args:[[]],want:[]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
