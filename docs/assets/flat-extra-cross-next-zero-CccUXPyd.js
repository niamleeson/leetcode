const e='A binary string prefix is followed by a single new 0. Count how many of the 1s already in prefix this new 0 must pass when all zeros move before all ones using neighboring swaps. Ignore crossings caused by earlier zeros.\n\n**Examples**\n\n```text\nprefix = "1011"\nOutput = 3\n```\n\n```text\nprefix = "000"\nOutput = 0\n```\n\n```text\nprefix = ""\nOutput = 0\n```',n=[{title:"Count the crossings made by one new zero",intuition:"Each earlier one is on the wrong side of this zero. Earlier zeros can stay on its left.",hints:["Count the ones in the supplied prefix."],approach:"Visit each earlier ball and increment the count only for a one.",explanation:"The new zero must pass each earlier one once, and can move without passing any other zero.",code:`function solve(prefix) {
    let count = 0;
    for (const ball of prefix) {
        if (ball === "1") count++;
    }
    return count;
}`,pythonCode:`def solve(prefix):
    count = 0
    for ball in prefix:
        if ball == "1":
            count += 1
    return count`,englishPseudocode:{javascript:`FUNCTION count the crossings made by one new zero
    Start the crossing count at zero.
    For every earlier ball:
        If it is a one, count one required crossing.
    Return the number of crossings.`,python:`FUNCTION count the crossings made by one new zero
    Start the crossing count at zero.
    For every earlier ball:
        If it is a one, count one required crossing.
    Return the number of crossings.`},walkthrough:"Before the new zero in 1011, the four prefix balls contribute 1, 0, 1 and 1. The new zero must cross three ones.",pythonWalkthrough:"Before the new zero in 1011, the four prefix balls contribute 1, 0, 1 and 1. The new zero must cross three ones.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"length of the prefix"},example:`prefix = "1011"
Output = 3`}],o=[{args:["1011"],want:3},{args:["000"],want:0},{args:[""],want:0}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
