const e=`Count the items whose field named by ruleKey equals ruleValue. Each row gives type, color and name in that order.

**Examples**

\`\`\`text
items = [["pen", "blue", "ink"], ["cap", "red", "sun"]]
ruleKey = "color"
ruleValue = "blue"
Output = 1
\`\`\`

\`\`\`text
items = [["pen", "blue", "ink"]]
ruleKey = "name"
ruleValue = "pen"
Output = 0
\`\`\``,n=[{title:"Count matching fields across rows",intuition:"The key stays fixed across the scan. Only the value in that column changes from row to row.",approach:"Look up the column once. Count rows whose value in that column equals the requested value.",hints:["Can the column lookup be done before the loop?"],code:`function countMatches(items, ruleKey, ruleValue) {
    const slots = { type: 0, color: 1, name: 2 };
    const i = slots[ruleKey];
    let count = 0;
    for (const row of items) {
        if (row[i] === ruleValue) count++;
    }
    return count;
}`,pythonCode:`class Solution:
    def countMatches(self, items, ruleKey, ruleValue):
        slots = {"type": 0, "color": 1, "name": 2}
        i = slots[ruleKey]
        count = 0
        for row in items:
            if row[i] == ruleValue:
                count += 1
        return count`,englishPseudocode:{javascript:`FUNCTION count matching fields across rows
    Find the column selected by the rule
    Start a match count at zero
    For each item
        Read that column and count the item if it matches the requested value
    Return the match count`,python:`FUNCTION count matching fields across rows
    Find the column selected by the rule
    Start a match count at zero
    For each item
        Read that column and count the item if it matches the requested value
    Return the match count`},explanation:"A word appearing in another column cannot make the row qualify. Each row gets one comparison in the chosen column.",walkthrough:"Use color, slot 1. The first row has blue, so count becomes 1. The second has red, so count stays 1. Return 1.",pythonWalkthrough:"Use color, slot 1. The first row has blue, so count becomes 1. The second has red, so count stays 1. Return 1.",example:`items = [["pen", "blue", "ink"], ["cap", "red", "sun"]]
ruleKey = "color"
ruleValue = "blue"
Output = 1`,timeComplexity:"O(N × L)",spaceComplexity:"O(1)",variables:{N:"number of items",L:"maximum length of a compared field"}}],t=[{args:[[["pen","blue","ink"],["cap","red","sun"]],"color","blue"],want:1},{args:[[["pen","blue","ink"]],"name","pen"],want:0}],o="countMatches",u={descriptionMarkdown:e,solutions:n,cases:t,entryPoint:o};export{t as cases,u as default,e as descriptionMarkdown,o as entryPoint,n as solutions};
