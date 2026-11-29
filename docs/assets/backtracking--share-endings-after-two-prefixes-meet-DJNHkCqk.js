const e=`A word of n letters has n+1 suffix boundaries, including its end. Given the end indices of two valid starting phrases and a suffix cache represented by an array of lists, return [how many different cache entries the phrases need, their two lists of endings]. Both end indices are valid.

**Examples**

\`\`\`text
first_end = 2
second_end = 2
endings = [[], [], ["go"], [""]]
Output = [1, [["go"], ["go"]]]
\`\`\`

\`\`\`text
first_end = 0
second_end = 1
endings = [[], [""]]
Output = [2, [[], [""]]]
\`\`\``,n=[{title:"Share endings after two prefixes meet",intuition:"A suffix starts at a position. The path of words used to reach that position cannot change what follows it.",approach:"Compare the two end positions to determine whether they share a cache entry, then read the completions stored at each requested boundary.",hints:["Does the suffix need to know which phrase reached it?"],code:`function solve(firstEnd, secondEnd, endings) {
    let entries = 1;
    if (firstEnd !== secondEnd) {
        entries = 2;
    }
    return [entries, [endings[firstEnd], endings[secondEnd]]];
}`,pythonCode:`def solve(first_end, second_end, endings):
    entries = 1
    if first_end != second_end:
        entries = 2
    return [entries, [endings[first_end], endings[second_end]]]`,englishPseudocode:{javascript:`FUNCTION share endings after two prefixes meet
    Assume both phrases use one entry
    If their ending positions differ, count two entries
    Look up the completions from each ending position
    Return the number of entries and both completion lists`,python:`FUNCTION share endings after two prefixes meet
    Assume both phrases use one entry
    If their ending positions differ, count two entries
    Look up the completions from each ending position
    Return the number of entries and both completion lists`},walkthrough:`Two phrases of lengths one-plus-one and two both end at index 2.
The supplied cache is [[], [], ["go"], [""]]. Both requests use entry 2, which holds ["go"].
Return [1, [["go"], ["go"]]].`,pythonWalkthrough:`Two phrases of lengths one-plus-one and two both end at index 2.
The supplied cache is [[], [], ["go"], [""]]. Both requests use entry 2, which holds ["go"].
Return [1, [["go"], ["go"]]].`,explanation:"A recursive call can save all completions for its start index once. Later calls at that index can reuse the same list. Only references to the existing completion lists are returned.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first_end = 2
second_end = 2
endings = [[], [], ["go"], [""]]
Output = [1, [["go"], ["go"]]]`}],t=[{args:[2,2,[[],[],["go"],[""]]],want:[1,[["go"],["go"]]]},{args:[0,1,[[],[""]]],want:[2,[[],[""]]]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
