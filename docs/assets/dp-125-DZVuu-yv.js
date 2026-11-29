const e=`Write the cost of converting each prefix of “ab” to the empty word using deletions. Reverse the direction and use insertions.

Return [deletion costs, insertion costs], each starting with the empty-prefix cost.

**Examples**

\`\`\`text
word = "ab"
Output = [[0, 1, 2], [0, 1, 2]]
\`\`\`

\`\`\`text
word = ""
Output = [[0], [0]]
\`\`\``,t=[{title:"Edit an empty word",intuition:"Deleting a prefix to empty costs one operation per letter. Constructing that same prefix from empty also costs one insertion per letter. Return deletion costs first.",approach:"Record each prefix length twice, once as its deletion cost and once as its insertion cost.",hints:["How many single-letter operations can remove every letter of a prefix?"],code:`function solve(word) {
    let remove = [];
    let insert = [];
    for (let length = 0; length < word.length + 1; length++) {
        remove.push(length);
        insert.push(length);
    }
    return [remove, insert];
}`,pythonCode:`def solve(word):
    remove = []
    insert = []
    for length in range(len(word) + 1):
        remove.append(length)
        insert.append(length)
    return [remove, insert]`,englishPseudocode:{javascript:`FUNCTION fill both empty-prefix edges of an edit table
    For every prefix length including zero:
        Record one deletion per letter to reach empty
        Record one insertion per letter to build the prefix from empty
    Return the two edge lists`,python:`FUNCTION fill both empty-prefix edges of an edit table
    For every prefix length including zero:
        Record one deletion per letter to reach empty
        Record one insertion per letter to build the prefix from empty
    Return the two edge lists`},walkthrough:`1. For the empty prefix both costs are zero.
2. For a, one deletion empties it and one insertion constructs it.
3. For ab, either direction takes two operations.
4. Return [[0,1,2],[0,1,2]].`,pythonWalkthrough:`1. For the empty prefix both costs are zero.
2. For a, one deletion empties it and one insertion constructs it.
3. For ab, either direction takes two operations.
4. Return [[0,1,2],[0,1,2]].`,explanation:"These lists form the first column and first row of an edit table and give interior cells their smallest starting problems.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of letters in the word."},example:`word = "ab"
Output = [[0, 1, 2], [0, 1, 2]]`}],n=[{args:["ab"],want:[[0,1,2],[0,1,2]]},{args:[""],want:[[0],[0]]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
