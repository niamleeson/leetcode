const e="A fair six-sided die should produce one of four equally likely labels 1–4. Given a single roll from 1 through 6, return its label when it is usable, or zero when it requires another roll.\n\n**Examples**\n\n```text\nroll = 5\nOutput = 0\n```\n\n```text\nroll = 3\nOutput = 3\n```",l=[{title:"Keep a fair die outcome or retry",intuition:"Giving each of four labels exactly one die face keeps their probabilities equal after acceptance.",hints:["Would folding 5 onto label 1 give every label the same chance?"],approach:"Reserve faces 1–4 and discard 5 and 6.",code:`function solve(roll) {
    return roll <= 4 ? roll : 0;
}`,pythonCode:`def solve(roll):
    return roll if roll <= 4 else 0`,walkthrough:`A roll of 5 has no assigned label. Report 0 so the caller will retry.
A roll of 3 has its own label and can be kept.`,pythonWalkthrough:`A roll of 5 has no assigned label. Report 0 so the caller will retry.
A roll of 3 has its own label and can be kept.`,explanation:"Conditioned on an accepted roll, each label comes from one of four equally likely faces.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION keep a fair die outcome or retry
    Keep the faces assigned to requested labels
    Report a retry for each remaining face`,python:`FUNCTION keep a fair die outcome or retry
    Keep the faces assigned to requested labels
    Report a retry for each remaining face`},example:`roll = 5
Output = 0`}],o=[{args:[5],want:0},{args:[3],want:3},{args:[4],want:4}],a={descriptionMarkdown:e,solutions:l,cases:o};export{o as cases,a as default,e as descriptionMarkdown,l as solutions};
