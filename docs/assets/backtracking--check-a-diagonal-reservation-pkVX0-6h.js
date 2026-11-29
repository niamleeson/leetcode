const e=`Two queens are in different rows and columns. Given their [row, column] pairs, return whether they share either diagonal.

**Examples**

\`\`\`text
first = [1, 3]
second = [2, 2]
Output = true
\`\`\`

\`\`\`text
first = [1, 1]
second = [3, 3]
Output = true
\`\`\`

\`\`\`text
first = [0, 1]
second = [2, 4]
Output = false
\`\`\``,t=[{title:"Check a diagonal reservation",intuition:"Diagonal attack reduces to testing whether one of the two types of reservation matches.",approach:"Compare the coordinate sums of the two squares. If those differ, compare the coordinate differences to check the other diagonal direction.",hints:["Compare identifiers of the same type."],code:`function solve(first, second) {
    const [a, b] = first;
    const [c, d] = second;
    if (a + b === c + d) {
        return true;
    }
    return a - b === c - d;
}`,pythonCode:`def solve(first, second):
    a, b = first
    c, d = second
    if a + b == c + d:
        return True
    return a - b == c - d`,englishPseudocode:{javascript:`FUNCTION check a diagonal reservation
    Read the coordinates of both queens
    If their diagonal sums match, return true
    Otherwise return whether their diagonal differences match`,python:`FUNCTION check a diagonal reservation
    Read the coordinates of both queens
    If their diagonal sums match, return true
    Otherwise return whether their diagonal differences match`},walkthrough:`Squares [1,3] and [2,2] have sums 4 and 4.
The first diagonal already matches, so the first queen attacks the second.
Return true.`,pythonWalkthrough:`Squares [1,3] and [2,2] have sums 4 and 4.
The first diagonal already matches, so the first queen attacks the second.
Return true.`,explanation:"With many queens, one set of sums and one set of differences answer the same question without scanning queen positions.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first = [1, 3]
second = [2, 2]
Output = true`}],n=[{args:[[1,3],[2,2]],want:!0},{args:[[1,1],[3,3]],want:!0},{args:[[0,1],[2,4]],want:!1}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
