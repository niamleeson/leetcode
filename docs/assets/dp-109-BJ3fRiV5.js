const e=`For [3, 1, 2], the best lengths ending at the first two positions are both one. At 2, choose the longest eligible predecessor and extend its length, or start with 2 alone.

earlier and lengths are aligned arrays. value is the new ending that follows them.

**Examples**

\`\`\`text
earlier = [3, 1]
lengths = [1, 1]
value = 2
Output = 2
\`\`\`

\`\`\`text
earlier = [2, 2]
lengths = [1, 1]
value = 2
Output = 1
\`\`\`

\`\`\`text
earlier = []
lengths = []
value = 7
Output = 1
\`\`\``,n=[{title:"Find a length ending here",intuition:"Each strictly smaller earlier value is eligible as the penultimate element. Its existing sequence can gain one new final value.",approach:"Scan earlier values and compare the lengths offered by every strictly smaller predecessor.",hints:["A predecessor must occur earlier and have a strictly smaller value."],code:`function solve(earlier, lengths, value) {
    let best = 1;
    for (let j = 0; j < earlier.length; j++) {
        if (earlier[j] < value) {
            best = Math.max(best, lengths[j] + 1);
        }
    }
    return best;
}`,pythonCode:`def solve(earlier, lengths, value):
    best = 1
    for j in range(len(earlier)):
        if earlier[j] < value:
            best = max(best, lengths[j] + 1)
    return best`,englishPseudocode:{javascript:`FUNCTION find the best increasing length ending at a new value
    Begin with the new value alone
    For each earlier position:
        If its value is strictly smaller, try extending its best sequence
        Keep the largest eligible length
    Return the saved length`,python:`FUNCTION find the best increasing length ending at a new value
    Begin with the new value alone
    For each earlier position:
        If its value is strictly smaller, try extending its best sequence
        Keep the largest eligible length
    Return the saved length`},walkthrough:`1. At 2 start with length 1.
2. The earlier 3 is too large.
3. Earlier 1 can extend its length 1 by taking 2, producing length 2.
4. Return 2.`,pythonWalkthrough:`1. At 2 start with length 1.
2. The earlier 3 is too large.
3. Earlier 1 can extend its length 1 by taking 2, producing length 2.
4. Return 2.`,explanation:"The best predecessor is chosen by its sequence length, even if another eligible value is numerically closer to the new value.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of input values."},example:`earlier = [3, 1]
lengths = [1, 1]
value = 2
Output = 2`}],t=[{args:[[3,1],[1,1],2],want:2},{args:[[2,2],[1,1],2],want:1},{args:[[],[],7],want:1}],l={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,l as default,e as descriptionMarkdown,n as solutions};
