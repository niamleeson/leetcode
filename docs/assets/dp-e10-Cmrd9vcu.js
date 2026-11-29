const o=`Each pair of people has a compatibility score. Add the scores of pairs in a supplied group, giving zero to a singleton.

**Examples**

\`\`\`text
group = [0, 2]
scores = [[0, 2, 5], [2, 0, 1], [5, 1, 0]]
Output = 5
\`\`\`

\`\`\`text
group = [0]
scores = [[0]]
Output = 0
\`\`\``,e=[{title:"Score a group",intuition:"Every contribution belongs to one unordered pair. Starting the second person after the first counts the pair once.",approach:"Visit pairs of distinct group members once and total their scores.",hints:["What score should a singleton earn?"],code:`function solve(group, scores) {
    let total = 0;
    for (let i = 0; i < group.length; i++) {
        for (let j = i + 1; j < group.length; j++) {
            total += scores[group[i]][group[j]];
        }
    }
    return total;
}`,pythonCode:`def solve(group, scores):
    total = 0
    for i in range(len(group)):
        for j in range(i + 1, len(group)):
            total += scores[group[i]][group[j]]
    return total`,englishPseudocode:{javascript:`FUNCTION score a group
    For each person in the group:
        Add the score with each later person
    Return the total across unique pairs`,python:`FUNCTION score a group
    For each person in the group:
        Add the score with each later person
    Return the total across unique pairs`},walkthrough:`Group [0, 2] has one pair.
The score from person 0 to 2 is 5.
Return 5.`,pythonWalkthrough:`Group [0, 2] has one pair.
The score from person 0 to 2 is 5.
Return 5.`,explanation:"Only two different members can form a contributing pair. The inner loop starts beyond its partner so that no pair has a second ordering.",timeComplexity:"O(K²)",spaceComplexity:"O(1)",variables:{K:"Number of people in the group."},example:`group = [0, 2]
scores = [[0, 2, 5], [2, 0, 1], [5, 1, 0]]
Output = 5`}],n=[{args:[[0,2],[[0,2,5],[2,0,1],[5,1,0]]],want:5},{args:[[0],[[0]]],want:0}],r={descriptionMarkdown:o,solutions:e,cases:n};export{n as cases,r as default,o as descriptionMarkdown,e as solutions};
