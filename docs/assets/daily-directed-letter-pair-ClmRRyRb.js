const e=`Write solve(source, target, rules). The two characters and each pair in rules use letters or digits. Return whether one occurrence of source can match target by staying as it is or using a single listed replacement in its given direction.

**Examples**

\`\`\`text
source = "a"
target = "c"
rules = [["a", "b"], ["b", "c"]]
Output = false
\`\`\`

Two separate arrows would be needed to turn a into c.

\`\`\`text
source = "a"
target = "b"
rules = [["a", "b"], ["a", "c"]]
Output = true
\`\`\`

The first arrow directly permits this change.`,t={question:"How would you handle an exact match, a reversed arrow, and a chain of two arrows?",answer:"Accept equal characters immediately. Otherwise a single row must contain exactly [source, target]. A direction reversal or a two-step route gives no permission."},r=[{title:"Check a directed letter replacement",intuition:"An arrow authorizes one change to one occurrence. Picture a ticket printed with both the departure and arrival letters.",approach:"Check equality, then scan the rules for one matching ordered pair. Return false after the last rule if none matches.",hints:["What happens when the two characters are equal and the list is empty?","Which character must appear in the first position of a matching pair?"],explanation:"Every valid match either keeps the character or uses one direct instruction. With r rules a single lookup by scanning costs O(r). The full challenge checks many pairs, so it can build a set once.",code:`function solve(source, target, rules) {
    if (source === target) return true;
    for (const [from, to] of rules) {
        if (from === source && to === target) return true;
    }
    return false;
}`,pythonCode:`def solve(source, target, rules):
    if source == target:
        return True
    for origin, destination in rules:
        if origin == source and destination == target:
            return True
    return False`,englishPseudocode:{javascript:`FUNCTION check a direct change
    Accept an exact character match
    FOR each ordered pair
        Accept if both its source and target match
    RETURN false`,python:`FUNCTION check a direct change
    Accept an exact character match
    FOR each ordered pair
        Accept if both its source and target match
    RETURN false`},walkthrough:"For a → c, a differs from c. The pair [a, b] has the wrong target and [b, c] has the wrong source. Return false.",pythonWalkthrough:"With source a and target c, the first pair fails the destination test. The second fails the origin test. The loop ends and returns False.",timeComplexity:"O(r)",spaceComplexity:"O(1)",variables:{r:"number of replacement rules"},example:`source = "a"
target = "c"
rules = [["a", "b"], ["b", "c"]]
Output = false`}],a=[{args:["a","c",[["a","b"],["b","c"]]],want:!1},{args:["a","b",[["a","b"],["a","c"]]],want:!0},{args:["x","x",[]],want:!0},{args:["b","a",[["a","b"]]],want:!1},{args:["B","b",[]],want:!1},{args:["0","O",[["0","O"]]],want:!0}],n={descriptionMarkdown:e,designCheck:t,solutions:r,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as designCheck,r as solutions};
