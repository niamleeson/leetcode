const e="At least two scores are on a stack, newest last. Add the sum of the latest two scores as a new score, keeping the originals. Return the stack.\n\n**Examples**\n\n```text\nscores = [2, 8, 3]\nOutput = [2, 8, 3, 11]\n```\n\n```text\nscores = [-3, 1]\nOutput = [-3, 1, -2]\n```",t=[{title:"Build a score from the top two",intuition:"Some operations inspect the newest entries without consuming them. The newly computed score goes on top.",approach:"Read the two newest scores. Push their sum and return the extended history.",hints:["Does creating the new score cancel either of its inputs?"],code:`function solve(scores) {
    const combined = scores.at(-1) + scores.at(-2);
    scores.push(combined);
    return scores;
}`,pythonCode:`def solve(scores):
    combined = scores[-1] + scores[-2]
    scores.append(combined)
    return scores`,englishPseudocode:{javascript:`FUNCTION build a score from the top two
    Read the two newest scores
    Add them together
    Push their sum and return the extended history`,python:`FUNCTION build a score from the top two
    Read the two newest scores
    Add them together
    Push their sum and return the extended history`},walkthrough:`The scores are [2, 8, 3]. The newest two are 3 and 8.
Their sum is 11. Append it without removing either score.
Return [2, 8, 3, 11].`,pythonWalkthrough:`The scores are [2, 8, 3]. The newest two are 3 and 8.
Their sum is 11. Append it without removing either score.
Return [2, 8, 3, 11].`,explanation:"Reading the top entries preserves them for later operations. Appending changes what the next operation considers newest.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`scores = [2, 8, 3]
Output = [2, 8, 3, 11]`}],s=[{args:[[2,8,3]],want:[2,8,3,11]},{args:[[-3,1]],want:[-3,1,-2]}],o={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,o as default,e as descriptionMarkdown,t as solutions};
