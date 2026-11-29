const n=`Given a limit of n pairs and the counts of opening and closing parentheses in a valid prefix, list the legal next symbols. List an open parenthesis first.

**Examples**

\`\`\`text
n = 2
opens = 1
closes = 0
Output = ["(", ")"]
\`\`\`

\`\`\`text
n = 2
opens = 1
closes = 1
Output = ["("]
\`\`\`

\`\`\`text
n = 1
opens = 1
closes = 1
Output = []
\`\`\``,e=[{title:"Choose the next parenthesis",intuition:"A new opening must fit the pair limit. A closing needs an opening that has not already been closed.",approach:"Test the two symbols independently using the available opening quota and unmatched opening count.",hints:["Can a closing parenthesis be the first symbol?"],code:`function solve(n, opens, closes) {
    const choices = [];
    if (opens < n) choices.push("(");
    if (closes < opens) choices.push(")");
    return choices;
}`,pythonCode:`def solve(n, opens, closes):
    choices = []
    if opens < n:
        choices.append("(")
    if closes < opens:
        choices.append(")")
    return choices`,englishPseudocode:{javascript:`FUNCTION choose the next parenthesis
    Offer an opening if the quota has room
    Offer a closing if a previous opening still needs one
    Return the legal symbols`,python:`FUNCTION choose the next parenthesis
    Offer an opening if the quota has room
    Offer a closing if a previous opening still needs one
    Return the legal symbols`},walkthrough:`With n=2, opens=1, closes=0, one opening is still available and the previous one can close.
Return ["(",")"].`,pythonWalkthrough:`With n=2, opens=1, closes=0, one opening is still available and the previous one can close.
Return ["(",")"].`,explanation:"At a finished prefix both counts equal n, so no further symbol is eligible.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`n = 2
opens = 1
closes = 0
Output = ["(", ")"]`}],s=[{args:[2,1,0],want:["(",")"]},{args:[2,1,1],want:["("]},{args:[1,1,1],want:[]}],o={descriptionMarkdown:n,solutions:e,cases:s};export{s as cases,o as default,n as descriptionMarkdown,e as solutions};
