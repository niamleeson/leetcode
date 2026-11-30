const e=`One item has three fields in order: type, color and name. Return the field selected by key, which is one of those three names.

**Examples**

\`\`\`text
item = ["phone", "blue", "pixel"]
key = "color"
Output = "blue"
\`\`\`

\`\`\`text
item = ["pen", "red", "gel"]
key = "name"
Output = "gel"
\`\`\``,t=[{title:"Read the field named by a rule",intuition:"A rule names a column. Its position stays the same from one item to the next.",approach:"Translate the requested field name into a column index, then read that slot from the row.",hints:["Which position holds color in every row?"],code:`function solve(item, key) {
    const slot = { type: 0, color: 1, name: 2 };
    return item[slot[key]];
}`,pythonCode:`def solve(item, key):
    slot = {"type": 0, "color": 1, "name": 2}
    return item[slot[key]]`,englishPseudocode:{javascript:`FUNCTION read the field named by a rule
    Associate each field name with its position
    Look up the position for the requested field
    Return the item at that position`,python:`FUNCTION read the field named by a rule
    Associate each field name with its position
    Look up the position for the requested field
    Return the item at that position`},explanation:"Type, color and name occupy slots 0, 1 and 2 in every item. The same rule therefore selects the same slot in different rows.",walkthrough:"For [phone,blue,pixel] with key color, the table gives slot 1. Reading slot 1 returns blue.",pythonWalkthrough:"For [phone,blue,pixel] with key color, the table gives slot 1. Reading slot 1 returns blue.",example:`item = ["phone", "blue", "pixel"]
key = "color"
Output = "blue"`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],o=[{args:[["phone","blue","pixel"],"color"],want:"blue"},{args:[["pen","red","gel"],"name"],want:"gel"},{args:[["book","pink","art"],"type"],want:"book"}],n={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,n as default,e as descriptionMarkdown,t as solutions};
