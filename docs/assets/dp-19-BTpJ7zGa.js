const t="Return only the count for five stairs. Reuse two storage slots and show which two previous distances they represent after each move.\n\n**Examples**\n\n```text\nstairs = 5\nOutput = 8\n```\n\n```text\nstairs = 0\nOutput = 1\n```\n\n```text\nstairs = 2\nOutput = 2\n```",e=[{title:"Keep the last two counts",intuition:"The next count only needs the counts one and two stairs below it. After adding them, the older one can be discarded.",approach:"Keep only the two most recent counts and advance them after every addition.",hints:["Which two distances can reach the next stair in one move?"],code:`function solve(stairs) {
    if (stairs === 0) {
        return 1;
    }
    let older = 1;
    let newer = 1;
    for (let height = 2; height <= stairs; height++) {
        const total = older + newer;
        older = newer;
        newer = total;
    }
    return newer;
}`,pythonCode:`def solve(stairs):
    if stairs == 0:
        return 1
    older = 1
    newer = 1
    for height in range(2, stairs + 1):
        total = older + newer
        older = newer
        newer = total
    return newer`,englishPseudocode:{javascript:`FUNCTION keep the last two counts
    If the staircase is empty, return one route
    Start with counts for stairs zero and one
    For each higher stair:
        Add the counts behind it
        Keep the more recent count and this new count
    Return the count for the top`,python:`FUNCTION keep the last two counts
    If the staircase is empty, return one route
    Start with counts for stairs zero and one
    For each higher stair:
        Add the counts behind it
        Keep the more recent count and this new count
    Return the count for the top`},walkthrough:`At distances 0 and 1 the pair is [1, 1].
For 2, total 2 leaves [1, 2].
For 3, total 3 leaves [2, 3].
For 4, total 5 leaves [3, 5].
For 5, total 8 leaves [5, 8]. Return 8.`,pythonWalkthrough:`At distances 0 and 1 the pair is [1, 1].
For 2, total 2 leaves [1, 2].
For 3, total 3 leaves [2, 3].
For 4, total 5 leaves [3, 5].
For 5, total 8 leaves [5, 8]. Return 8.`,explanation:"Older counts have already contributed to their successors. Future updates never read them directly.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of stairs."},example:`stairs = 5
Output = 8`}],n=[{args:[5],want:8},{args:[0],want:1},{args:[2],want:2}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
