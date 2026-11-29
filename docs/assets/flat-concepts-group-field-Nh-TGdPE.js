const e=`group contains earlier labels for one key, in appearance order. Return a new group with label added last, leaving the input group unchanged. An unseen key starts with an empty group.

**Examples**

\`\`\`text
group = ["Ada", "Ari"]
label = "Ana"
Output = ["Ada", "Ari", "Ana"]
\`\`\`

\`\`\`text
group = []
label = "Bo"
Output = ["Bo"]
\`\`\``,n=[{title:"Place one label into an existing key group",intuition:"A group can receive more than one item, and the order inside it records arrival order.",hints:["Should appending a duplicate label replace an earlier copy?"],approach:"Extend the selected group by one element.",code:`function solve(group, label) {
    return [...group, label];
}`,pythonCode:`def solve(group, label):
    return [*group, label]`,walkthrough:`Group [Ada, Ari] receives Ana.
Keep both earlier labels and append Ana. Return [Ada, Ari, Ana].`,pythonWalkthrough:`Group [Ada, Ari] receives Ana.
Keep both earlier labels and append Ana. Return [Ada, Ari, Ana].`,explanation:"Every occurrence gets an entry, even when the label repeats.",timeComplexity:"O(K + 1)",spaceComplexity:"O(K + 1)",variables:{K:"number of earlier group members"},englishPseudocode:{javascript:`FUNCTION place one label into an existing key group
    Copy the earlier group in order
    Append the incoming label and return the new group`,python:`FUNCTION place one label into an existing key group
    Copy the earlier group in order
    Append the incoming label and return the new group`},example:`group = ["Ada", "Ari"]
label = "Ana"
Output = ["Ada", "Ari", "Ana"]`}],a=[{args:[["Ada","Ari"],"Ana"],want:["Ada","Ari","Ana"]},{args:[[],"Bo"],want:["Bo"]},{args:[["Jo"],"Jo"],want:["Jo","Jo"]}],r={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,r as default,e as descriptionMarkdown,n as solutions};
