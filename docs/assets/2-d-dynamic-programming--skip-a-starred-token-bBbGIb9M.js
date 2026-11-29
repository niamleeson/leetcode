const t="A valid pattern contains a letter or dot followed immediately by a star at position j and j + 1 respectively. Return the pattern index after using zero copies of that token.\n\n**Examples**\n\n```text\nj = 0\nOutput = 2\n```\n\n```text\nj = 4\nOutput = 6\n```",e=[{title:"Skip a starred token",intuition:"The token and its star together describe one optional repeated piece.",approach:"Skip the token and its attached star. Return the start of the following pattern piece.",hints:["Using zero copies consumes no input."],code:`function solve(j) {
    return j + 2;
}`,pythonCode:`def solve(j):
    return j + 2`,englishPseudocode:{javascript:`FUNCTION Skip a starred token
    Skip the token and its attached star.
    Return the start of the following pattern piece.`,python:`FUNCTION Skip a starred token
    Skip the token and its attached star.
    Return the start of the following pattern piece.`},walkthrough:`In "a*b", the token a sits at index 0 and its star at 1.
Zero copies leave the input untouched and move the pattern to 2, the b.`,pythonWalkthrough:`In "a*b", the token a sits at index 0 and its star at 1.
Zero copies leave the input untouched and move the pattern to 2, the b.`,explanation:"Skipping the complete pair also works at the end of the input when the remaining pattern can match empty.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`j = 0
Output = 2`}],n=[{args:[0],want:2},{args:[4],want:6}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
