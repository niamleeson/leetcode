const e=`Process [2, 5, 3, 4]. For each new value, scan the list for the first ending at least as large and update it, or extend the list.

Return the actual best-endings table by length. Each input position may be selected once, in order.

**Examples**

\`\`\`text
nums = [2, 5, 3, 4]
Output = [2, 3, 4]
\`\`\`

\`\`\`text
nums = [2, 2, 1]
Output = [1]
\`\`\`

\`\`\`text
nums = []
Output = []
\`\`\``,n=[{title:"Maintain one ending per length",intuition:"The entries give the smallest ending for lengths one, two, and so on. Replacing the first ending at least as large preserves its length and improves future extension options.",approach:"Maintain a sorted list of minimal endings indexed by subsequence length. Use a forward scan to select where each number belongs.",hints:["Find the first ending that cannot itself be immediately extended by the new value."],code:`function solve(nums) {
    const tails = [];
    for (const value of nums) {
        let pos = 0;
        while (pos < tails.length && tails[pos] < value) pos++;
        if (pos === tails.length) tails.push(value);
        else tails[pos] = value;
    }
    return tails;
}`,pythonCode:`def solve(nums):
    tails = []
    for value in nums:
        pos = 0
        while pos < len(tails) and tails[pos] < value:
            pos += 1
        if pos == len(tails):
            tails.append(value)
        else:
            tails[pos] = value
    return tails`,englishPseudocode:{javascript:`FUNCTION maintain one ending per length
    Start with no attainable lengths
    For each incoming value:
        Scan the existing endings until reaching one at least as large
        If none is large enough, append the value as a new longest ending
        Otherwise replace the first such ending with this value
    Return one smallest ending for each attained length`,python:`FUNCTION maintain one ending per length
    Start with no attainable lengths
    For each incoming value:
        Scan the existing endings until reaching one at least as large
        If none is large enough, append the value as a new longest ending
        Otherwise replace the first such ending with this value
    Return one smallest ending for each attained length`},walkthrough:`Process [2,5,3,4].
The 2 starts [2].
The 5 extends it to [2,5].
The 3 replaces 5 for length two, giving [2,3].
The 4 can extend that ending, giving [2,3,4].
Return [2,3,4].`,pythonWalkthrough:`Process [2,5,3,4].
The 2 starts [2].
The 5 extends it to [2,5].
The 3 replaces 5 for length two, giving [2,3].
The 4 can extend that ending, giving [2,3,4].
Return [2,3,4].`,explanation:"Replacing a larger ending at a given length preserves an attainable subsequence of that length. Entries for different lengths may come from different subsequences, so the list describes endings rather than a reconstructed answer.",timeComplexity:"O(N²)",spaceComplexity:"O(N)",variables:{N:"number of input values"},example:`nums = [2, 5, 3, 4]
Output = [2, 3, 4]`}],t=[{args:[[2,5,3,4]],want:[2,3,4]},{args:[[2,2,1]],want:[1]},{args:[[]],want:[]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
