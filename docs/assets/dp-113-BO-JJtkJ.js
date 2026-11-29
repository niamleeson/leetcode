const e=`At a new position, one predecessor offers length three in two ways. A second offers length three in one way. Combine them. Repeat when the second offers length four instead.

Each input pair describes a proposed completed length and its number of ways. The two proposals have distinct predecessors.

**Examples**

\`\`\`text
firstLen = 3
firstCount = 2
nextLen = 3
nextCount = 1
Output = [3, 3]
\`\`\`

\`\`\`text
firstLen = 3
firstCount = 2
nextLen = 4
nextCount = 1
Output = [4, 1]
\`\`\`

\`\`\`text
firstLen = 4
firstCount = 2
nextLen = 3
nextCount = 7
Output = [4, 2]
\`\`\``,n=[{title:"Replace or add a count",intuition:"Counts describe a specific length. A strictly better length replaces all shorter options. Equal-length alternatives contribute additional choices.",approach:"Compare the lengths first. Replace the stored pair on a better length and increase its count on an equal length.",hints:["Does a shorter offer contribute to the count of longest selections?"],code:`function solve(firstLen, firstCount, nextLen, nextCount) {
    if (nextLen > firstLen) {
        return [nextLen, nextCount];
    }
    if (nextLen === firstLen) {
        return [firstLen, firstCount + nextCount];
    }
    return [firstLen, firstCount];
}`,pythonCode:`def solve(firstLen, firstCount, nextLen, nextCount):
    if nextLen > firstLen:
        return [nextLen, nextCount]
    if nextLen == firstLen:
        return [firstLen, firstCount + nextCount]
    return [firstLen, firstCount]`,englishPseudocode:{javascript:`FUNCTION merge two offers from different predecessors
    If the second length is better, take its length and count
    If the lengths tie, keep their length and add their counts
    Otherwise keep the first offer`,python:`FUNCTION merge two offers from different predecessors
    If the second length is better, take its length and count
    If the lengths tie, keep their length and add their counts
    Otherwise keep the first offer`},walkthrough:`1. The first offer reaches length 3 in two ways.
2. The second also reaches length 3 in one way.
3. Neither length wins, so combine 2 and 1.
4. Return [3,3].`,pythonWalkthrough:`1. The first offer reaches length 3 in two ways.
2. The second also reaches length 3 in one way.
3. Neither length wins, so combine 2 and 1.
4. Return [3,3].`,explanation:"Keeping an old count after finding a longer sequence would incorrectly include shorter selections in the result.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`firstLen = 3
firstCount = 2
nextLen = 3
nextCount = 1
Output = [3, 3]`}],t=[{args:[3,2,3,1],want:[3,3]},{args:[3,2,4,1],want:[4,1]},{args:[4,2,3,7],want:[4,2]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
