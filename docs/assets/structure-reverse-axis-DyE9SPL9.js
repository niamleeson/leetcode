const e=`From a pair of positive coordinates, a move adds their maximum to either coordinate. You are given the endpoint with x strictly greater than y. If any positive predecessor exists, the changed axis must be x. Return its old x value, or -1 if no such predecessor exists.

**Examples**

\`\`\`text
x = 5
y = 4
Output = 1
\`\`\`

\`\`\`text
x = 12
y = 4
Output = 6
\`\`\``,t=[{title:"Recover a forced move on the larger axis",intuition:"If the old x was below y, the step added y. If it was at least y, it doubled. Comparing x with twice y distinguishes those two cases.",hints:["Can an endpoint whose x is at least twice y have come from an old x below y?"],approach:"Below twice y, subtract y. At or above twice y, undo doubling if possible.",explanation:"With unequal positive endpoints, trying to change the smaller final axis cannot produce that ordering. Repeating forced inverse steps avoids exploring a branching forward tree.",code:`function solve(x, y) {
    if (x < 2 * y) return x - y;
    if (x % 2 !== 0) return -1;
    return x / 2;
}`,pythonCode:`def solve(x, y):
    if x < 2 * y:
        return x - y
    if x % 2 != 0:
        return -1
    return x // 2`,englishPseudocode:{javascript:`FUNCTION recover a forced move on the larger axis
    If the final larger coordinate is below twice the unchanged one:
        Undo the addition of the unchanged coordinate.
    Otherwise the old coordinate had to double:
        Report failure for an odd result.
        Return half an even result.`,python:`FUNCTION recover a forced move on the larger axis
    If the final larger coordinate is below twice the unchanged one:
        Undo the addition of the unchanged coordinate.
    Otherwise the old coordinate had to double:
        Report failure for an odd result.
        Return half an even result.`},walkthrough:`In (5,4), the changed coordinate is 5.
Five is below twice 4, so the added amount was 4.
The earlier x was 1. The forward move from (1,4) indeed reaches (5,4).`,pythonWalkthrough:`In (5,4), the changed coordinate is 5.
Five is below twice 4, so the added amount was 4.
The earlier x was 1. The forward move from (1,4) indeed reaches (5,4).`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`x = 5
y = 4
Output = 1`}],n=[{args:[5,4],want:1},{args:[12,4],want:6},{args:[11,4],want:-1},{args:[8,4],want:4}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
