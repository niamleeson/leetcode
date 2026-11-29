const e='Group nonempty lowercase labels by first letter. In each group keep input order and duplicates. Return an object mapping letters to lists. Use a callback to compute each label’s key.\n\n**Examples**\n\n```text\nlabels = ["bo", "ada", "ben"]\nOutput = {"b": ["bo", "ben"], "a": ["ada"]}\n```\n\n```text\nlabels = []\nOutput = {}\n```',a=[{title:"Group labels by the key a callback returns",intuition:"Computing the key and appending to its group are separate decisions.",hints:["If two distinct labels produce the same key, where should the second one go?"],approach:"Keep one list per computed key and append each item to exactly one list.",code:`function solve(labels) {
    const byFirstLetter = label => label[0];
    const groups = {};
    for (const label of labels) {
        const key = byFirstLetter(label);
        if (!Object.hasOwn(groups, key)) groups[key] = [];
        groups[key].push(label);
    }
    return groups;
}`,pythonCode:`def solve(labels):
    def by_first_letter(label):
        return label[0]
    groups = {}
    for label in labels:
        key = by_first_letter(label)
        groups.setdefault(key, []).append(label)
    return groups`,walkthrough:`For [bo, ada, ben], bo starts group b. Ada starts group a. Ben joins the existing b group.
The result has b→[bo, ben] and a→[ada].`,pythonWalkthrough:`For [bo, ada, ben], bo starts group b. Ada starts group a. Ben joins the existing b group.
The result has b→[bo, ben] and a→[ada].`,explanation:"Replacing the list on a repeated key would discard earlier members. Appending preserves both membership and order.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of input labels; reading a first letter takes constant time"},englishPseudocode:{javascript:`FUNCTION group labels by the key a callback returns
    For each label in input order:
        Ask the callback for its group key
        Create an empty group if this key is new
        Append the label to that group
    Return all groups`,python:`FUNCTION group labels by the key a callback returns
    For each label in input order:
        Ask the callback for its group key
        Create an empty group if this key is new
        Append the label to that group
    Return all groups`},example:`labels = ["bo", "ada", "ben"]
Output = {"b": ["bo", "ben"], "a": ["ada"]}`}],t=[{args:[["bo","ada","ben"]],want:{b:["bo","ben"],a:["ada"]}},{args:[[]],want:{}},{args:[["x","x"]],want:{x:["x","x"]}}],n={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
