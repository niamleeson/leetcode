const e='Turn a pair [name, score] into a table record with the fields name and score.\n\n**Examples**\n\n```text\npair = ["Jo", 4]\nOutput = {"name": "Jo", "score": 4}\n```\n\n```text\npair = ["Ada", 0]\nOutput = {"name": "Ada", "score": 0}\n```',n=[{title:"Turn one pair into a labeled row",intuition:"A schema attaches a meaning to each position in an input row.",approach:"Read the name and score by position and assign each to its named field.",hints:["Which field comes from the first position?"],code:`function solve(pair) {
    return {name: pair[0], score: pair[1]};
}`,pythonCode:`def solve(pair):
    return {"name": pair[0], "score": pair[1]}`,englishPseudocode:{javascript:`FUNCTION turn one pair into a labeled row
    Give the first value the name label
    Give the second value the score label
    Return the labeled row`,python:`FUNCTION turn one pair into a labeled row
    Give the first value the name label
    Give the second value the score label
    Return the labeled row`},walkthrough:`The pair ["Jo", 4] puts Jo in the name position and 4 in the score position.
Return a row with name Jo and score 4.`,pythonWalkthrough:`The pair ["Jo", 4] puts Jo in the name position and 4 in the score position.
Return a row with name Jo and score 4.`,explanation:"A later consumer can now read the score using its label without knowing the original column number.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`pair = ["Jo", 4]
Output = {"name": "Jo", "score": 4}`}],a=[{args:[["Jo",4]],want:{name:"Jo",score:4}},{args:[["Ada",0]],want:{name:"Ada",score:0}},{args:[["",1]],want:{name:"",score:1}}],o={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,o as default,e as descriptionMarkdown,n as solutions};
