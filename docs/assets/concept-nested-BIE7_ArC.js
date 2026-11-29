const e="Return the total of all the numbers in a small nested list, which can also be a single number. An empty list has total zero. Use up to ten levels of nesting.\n\n**Examples**\n\n```text\nvalue = [2, [3, 4], []]\nOutput = 9\n```\n\n```text\nvalue = []\nOutput = 0\n```",t=[{title:"Add the leaves of a nested list",intuition:"Every child has the same two possible shapes as its parent. A number needs no more work, and a list contributes the sum of its children.",approach:"Give a number its own value. Give a list the sum of its children’s values, using the same rule recursively.",hints:["What answer can be returned before looking at any children?"],code:`function solve(value) {
    if (!Array.isArray(value)) return value;
    let total = 0;
    for (const child of value) {
        total += solve(child);
    }
    return total;
}`,pythonCode:`def solve(value):
    if not isinstance(value, list):
        return value
    return sum(solve(child) for child in value)`,englishPseudocode:{javascript:`FUNCTION add the leaves of a nested list
    If the current value is a number, return it
    Otherwise start an empty total for the list
    For each child, find its total using the same rule and add it
    Return the combined total`,python:`FUNCTION add the leaves of a nested list
    If the current value is a number, return it
    Otherwise start an empty total for the list
    For each child, find its total using the same rule and add it
    Return the combined total`},walkthrough:`Open [2, [3, 4], []]. The number 2 contributes 2.
Inside [3, 4], the two numbers add to 7. The empty list contributes 0.
Return 2 + 7 + 0, which is 9.`,pythonWalkthrough:`Open [2, [3, 4], []]. The number 2 contributes 2.
Inside [3, 4], the two numbers add to 7. The empty list contributes 0.
Return 2 + 7 + 0, which is 9.`,explanation:"Every recursive call descends one layer. The numeric leaves contribute once each, and empty lists contribute zero.",timeComplexity:"O(N)",spaceComplexity:"O(H)",variables:{N:"number of lists and numbers visited",H:"maximum nesting depth plus one for the root call"},example:`value = [2, [3, 4], []]
Output = 9`}],n=[{args:[[2,[3,4],[]]],want:9},{args:[[]],want:0},{args:[5],want:5}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
