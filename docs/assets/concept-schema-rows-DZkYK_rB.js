const e='Turn each [name, score] pair into a record with fields name and score. Keep the row order and preserve duplicate records.\n\n**Examples**\n\n```text\npairs = [["Jo", 4], ["Bo", 0]]\nOutput = [{"name": "Jo", "score": 4}, {"name": "Bo", "score": 0}]\n```\n\n```text\npairs = []\nOutput = []\n```',o=[{title:"Label every row in a small table",intuition:"A single row transformation can be applied independently to every row of the table.",approach:"Assign the name and score fields to each pair in input order.",hints:["Does converting one row depend on a neighboring row?"],code:`function solve(pairs) {
    return pairs.map(([name, score]) => ({name, score}));
}`,pythonCode:`def solve(pairs):
    return [{"name": name, "score": score} for name, score in pairs]`,englishPseudocode:{javascript:`FUNCTION label every row in a small table
    For each pair in its original order:
        Label its first value as the name and its second as the score
    Return the collection of labeled rows`,python:`FUNCTION label every row in a small table
    For each pair in its original order:
        Label its first value as the name and its second as the score
    Return the collection of labeled rows`},walkthrough:`For [["Jo", 4], ["Bo", 0]] the first row becomes name Jo, score 4.
The next becomes name Bo, score 0.
Return both records in order.`,pythonWalkthrough:`For [["Jo", 4], ["Bo", 0]] the first row becomes name Jo, score 4.
The next becomes name Bo, score 0.
Return both records in order.`,explanation:"Each pair creates one row even when a previous pair contained identical data.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of rows, including the transformed records returned"},example:`pairs = [["Jo", 4], ["Bo", 0]]
Output = [{"name": "Jo", "score": 4}, {"name": "Bo", "score": 0}]`}],n=[{args:[[["Jo",4],["Bo",0]]],want:[{name:"Jo",score:4},{name:"Bo",score:0}]},{args:[[]],want:[]},{args:[[["A",1],["A",1]]],want:[{name:"A",score:1},{name:"A",score:1}]}],r={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,r as default,e as descriptionMarkdown,o as solutions};
