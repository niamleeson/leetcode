const e=`Two players take an end prize on each turn. shorter lists the best leads for all intervals of length size−1, from left to right. Return the best leads for every interval of length size. Use 2 ≤ size ≤ number of prizes and small integer prizes.

**Examples**

\`\`\`text
prizes = [1, 5, 2, 4]
size = 3
shorter = [4, 3, 2]
Output = [-2, 3]
\`\`\`

\`\`\`text
prizes = [3, 1]
size = 2
shorter = [3, 1]
Output = [2]
\`\`\``,t=[{title:"Fill one row of interval game leads",intuition:"Removing the left end or the right end leaves a known, one-prize-shorter interval. Its lead belongs to the opponent.",hints:["Which known interval remains after the left prize at position i is taken?"],approach:"Use two adjacent entries of the previous interval length for each current interval.",code:`function solve(prizes, size, shorter) {
    const row = [];
    for (let i = 0; i + size <= prizes.length; i++) {
        const j = i + size - 1;
        const left = prizes[i] - shorter[i + 1];
        const right = prizes[j] - shorter[i];
        row.push(Math.max(left, right));
    }
    return row;
}`,pythonCode:`def solve(prizes, size, shorter):
    row = []
    for i in range(len(prizes) - size + 1):
        j = i + size - 1
        left = prizes[i] - shorter[i + 1]
        right = prizes[j] - shorter[i]
        row.append(max(left, right))
    return row`,walkthrough:`For [1, 5, 2, 4], length-two leads are [4, 3, 2]. For [1, 5, 2] the choices give 1−3 or 2−4: save −2.
For [5, 2, 4], compare 5−2 and 4−3: save 3. Return [−2, 3].`,pythonWalkthrough:`For [1, 5, 2, 4], length-two leads are [4, 3, 2]. For [1, 5, 2] the choices give 1−3 or 2−4: save −2.
For [5, 2, 4], compare 5−2 and 4−3: save 3. Return [−2, 3].`,explanation:"All entries needed by a row were computed at the previous length. Repeating the operation builds the full game table.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of prize boxes, including the returned row’s upper bound"},englishPseudocode:{javascript:`FUNCTION fill one row of interval game leads
    Slide an interval of the requested size over the prizes
        For each end, subtract the opponent’s saved lead after taking it
        Save the better of the two leads
    Return this row of leads`,python:`FUNCTION fill one row of interval game leads
    Slide an interval of the requested size over the prizes
        For each end, subtract the opponent’s saved lead after taking it
        Save the better of the two leads
    Return this row of leads`},example:`prizes = [1, 5, 2, 4]
size = 3
shorter = [4, 3, 2]
Output = [-2, 3]`}],n=[{args:[[1,5,2,4],3,[4,3,2]],want:[-2,3]},{args:[[3,1],2,[3,1]],want:[2]},{args:[[4,4,4],2,[4,4,4]],want:[0,0]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
