const e=`With A, B and C available, list the groups that contain A. Include the group in which A is alone.

Supply a list of at most 16 distinct names. A valid group contains the first person on the list.

**Examples**

\`\`\`text
people = ["A", "B"]
Output = [["A"], ["A", "B"]]
\`\`\`

\`\`\`text
people = ["A", "B", "C"]
Output = [["A"], ["A", "B"], ["A", "C"], ["A", "B", "C"]]
\`\`\``,n=[{title:"Make one candidate group",intuition:"Anchoring the first person in the next group stops the same partition from starting with several different groups.",approach:"Enumerate selections and keep exactly those containing the anchor person.",hints:["Where does the first person belong in every candidate?"],code:`function solve(people) {
    let groups = [];
    for (let mask = 0; mask < 1 << people.length; mask++) {
        if (mask & 1) {
            let group = Array.from({ length: people.length }, (_, i) => i).filter(i => mask & (1 << i)).map(i => people[i]);
            groups.push(group);
        }
    }
    return groups;
}`,pythonCode:`def solve(people):
    groups = []
    for mask in range(1 << len(people)):
        if mask & 1:
            group = [people[i] for i in range(len(people)) if mask & (1 << i)]
            groups.append(group)
    return groups`,englishPseudocode:{javascript:`FUNCTION list candidate groups containing the first person
    Visit each possible selection
        If it contains the first person, collect its selected names
    Return the collected groups`,python:`FUNCTION list candidate groups containing the first person
    Visit each possible selection
        If it contains the first person, collect its selected names
    Return the collected groups`},walkthrough:`With A and B, the four masks describe nobody, A, B, and A with B.
Keep A and A with B.
Return [[A], [A, B]].`,pythonWalkthrough:`With A and B, the four masks describe nobody, A, B, and A with B.
Keep A and A with B.
Return [[A], [A, B]].`,explanation:"Keeping the anchor fixed allows singleton groups and avoids trying the same partition again with a different first group.",timeComplexity:"O(N × 2^N)",spaceComplexity:"O(N × 2^N)",variables:{N:"Number of people, at most 16."},example:`people = ["A", "B"]
Output = [["A"], ["A", "B"]]`}],t=[{args:[["A","B"]],want:[["A"],["A","B"]]},{args:[["A","B","C"]],want:[["A"],["A","B"],["A","C"],["A","B","C"]]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
