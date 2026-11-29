const e=`After choosing a group containing A, return the people still waiting to be grouped. Give the empty remainder a score of zero.

**Examples**

\`\`\`text
people = ["A", "B", "C"]
group = ["A", "C"]
Output = ["B"]
\`\`\`

\`\`\`text
people = ["A"]
group = ["A"]
Output = []
\`\`\``,n=[{title:"Find what is left",intuition:"The members chosen now cannot appear again in a later group.",approach:"Filter the people list by membership in the group just chosen.",hints:["Which people may appear in the next group?"],code:`function solve(people, group) {
    return people.filter(person => !group.includes(person));
}`,pythonCode:`def solve(people, group):
    return [person for person in people if person not in group]`,englishPseudocode:{javascript:`FUNCTION find the remaining people
    Read the original list in order
    Keep every person outside the chosen group
    Return the remainder`,python:`FUNCTION find the remaining people
    Read the original list in order
    Keep every person outside the chosen group
    Return the remainder`},walkthrough:`Read A: chosen; drop it.
B is available; keep it.
C is chosen; drop it.
Return [B].`,pythonWalkthrough:`Read A: chosen; drop it.
B is available; keep it.
C is chosen; drop it.
Return [B].`,explanation:"Keeping the original order of those who remain makes it easy to choose the next anchor.",timeComplexity:"O(N × K)",spaceComplexity:"O(N)",variables:{N:"Number of people.",K:"Size of the chosen group."},example:`people = ["A", "B", "C"]
group = ["A", "C"]
Output = ["B"]`}],o=[{args:[["A","B","C"],["A","C"]],want:["B"]},{args:[["A"],["A"]],want:[]}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
