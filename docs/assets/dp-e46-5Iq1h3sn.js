const e=`Find exactly the same position by binary search. Keep the strict-increase rule when a value equals an ending.

Return the minimum attainable ending per length for strictly increasing subsequences.

**Examples**

\`\`\`text
nums = [2, 5, 3, 4]
Output = [2, 3, 4]
\`\`\`

\`\`\`text
nums = [4, 4, 4]
Output = [4]
\`\`\`

\`\`\`text
nums = []
Output = []
\`\`\``,n=[{title:"Search the endings faster",intuition:"Because endings increase with their sequence lengths, halving the remaining search interval locates exactly the replacement position that a linear scan would find.",approach:"For each incoming number, halve the search range to find the earliest ending that is at least as large. Replace it or append at the end.",hints:["When the middle ending equals the new value, keep it eligible for replacement."],code:`function solve(nums) {
    const tails = [];
    for (const value of nums) {
        let lo = 0, hi = tails.length;
        while (lo < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (tails[mid] < value) lo = mid + 1;
            else hi = mid;
        }
        if (lo === tails.length) tails.push(value);
        else tails[lo] = value;
    }
    return tails;
}`,pythonCode:`def solve(nums):
    tails = []
    for value in nums:
        lo, hi = 0, len(tails)
        while lo < hi:
            mid = (lo + hi) // 2
            if tails[mid] < value:
                lo = mid + 1
            else:
                hi = mid
        if lo == len(tails):
            tails.append(value)
        else:
            tails[lo] = value
    return tails`,englishPseudocode:{javascript:`FUNCTION search the endings faster
    Start with an empty list of endings
    For each incoming value:
        Search the possible update positions by halves
        If the middle ending is too small, discard it and everything earlier
        Otherwise keep that midpoint as a candidate and examine earlier positions
        Replace the located ending, or append the value when the search runs past the list
    Return the sorted best endings`,python:`FUNCTION search the endings faster
    Start with an empty list of endings
    For each incoming value:
        Search the possible update positions by halves
        If the middle ending is too small, discard it and everything earlier
        Otherwise keep that midpoint as a candidate and examine earlier positions
        Replace the located ending, or append the value when the search runs past the list
    Return the sorted best endings`},walkthrough:`Process [2,5,3,4].
Insert 2 at 0.
For 5, middle 2 is smaller, so append 5.
For 3, middle 5 qualifies but 2 is too small; replace index 1 to get [2,3].
For 4, middle 3 is too small, so append at index 2.
Return [2,3,4].`,pythonWalkthrough:`Process [2,5,3,4].
Insert 2 at 0.
For 5, middle 2 is smaller, so append 5.
For 3, middle 5 qualifies but 2 is too small; replace index 1 to get [2,3].
For 4, middle 3 is too small, so append at index 2.
Return [2,3,4].`,explanation:"Strictly smaller endings remain extendable. An equal ending is replaced at its old length, so repeated copies of a value do not lengthen a strictly increasing sequence.",timeComplexity:"O(N log(N + 1))",spaceComplexity:"O(N)",variables:{N:"number of input values"},example:`nums = [2, 5, 3, 4]
Output = [2, 3, 4]`}],t=[{args:[[2,5,3,4]],want:[2,3,4]},{args:[[4,4,4]],want:[4]},{args:[[]],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
