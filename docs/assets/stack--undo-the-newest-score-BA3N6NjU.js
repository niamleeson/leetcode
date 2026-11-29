const e="Given a nonempty list of scores from oldest to newest, cancel the most recent score and return the remaining list.\n\n**Examples**\n\n```text\nscores = [4, 7, 2]\nOutput = [4, 7]\n```\n\n```text\nscores = [8]\nOutput = []\n```",n=[{title:"Undo the newest score",intuition:"The most recently recorded score already sits at the accessible end.",approach:"Remove the newest score from the end.",hints:["Which end changes when you undo the last entry?"],code:`function solve(scores) {
    scores.pop();
    return scores;
}`,pythonCode:`def solve(scores):
    scores.pop()
    return scores`,englishPseudocode:{javascript:`FUNCTION undo the newest score
    Remove the newest score from the end
    Return the remaining history`,python:`FUNCTION undo the newest score
    Remove the newest score from the end
    Return the remaining history`},walkthrough:`The scores in order are 4, 7, 2.
Cancel the most recent score, 2.
Return [4, 7].`,pythonWalkthrough:`The scores in order are 4, 7, 2.
Cancel the most recent score, 2.
Return [4, 7].`,explanation:"Removing the last entry preserves the order of every earlier score.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`scores = [4, 7, 2]
Output = [4, 7]`}],t=[{args:[[4,7,2]],want:[4,7]},{args:[[8]],want:[]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
