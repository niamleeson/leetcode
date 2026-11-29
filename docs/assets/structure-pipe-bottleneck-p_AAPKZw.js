const e="A nonempty list gives the unused capacity of each pipe along one route. The same extra water must pass through every pipe. Return the largest amount you can send.\n\n**Examples**\n\n```text\nfree = [4, 2, 5]\nOutput = 2\n```\n\n```text\nfree = [4, 0]\nOutput = 0\n```",t=[{title:"Send water along a fixed route",intuition:"The tightest pipe limits this whole route.",hints:["Could you send three units through a pipe with room for only two?"],approach:"Start with the room in the first pipe and narrow the limit at each remaining pipe.",explanation:"Every pipe can accept the minimum. Any larger amount exceeds at least one capacity.",code:`function solve(free) {
    let limit = free[0];
    for (let i = 1; i < free.length; i++) {
        limit = Math.min(limit, free[i]);
    }
    return limit;
}`,pythonCode:`def solve(free):
    limit = free[0]
    for i in range(1, len(free)):
        limit = min(limit, free[i])
    return limit`,englishPseudocode:{javascript:`FUNCTION send water along a fixed route
    Use the first pipe as the initial limit.
    For every remaining pipe:
        Lower the limit if this pipe has less room.
    Return the tightest limit.`,python:`FUNCTION send water along a fixed route
    Use the first pipe as the initial limit.
    For every remaining pipe:
        Lower the limit if this pipe has less room.
    Return the tightest limit.`},walkthrough:`Start with room for 4.
The second pipe has room for 2, so lower the limit to 2.
The third has room for 5, so the limit stays 2.
Return 2.`,pythonWalkthrough:`Start with room for 4.
The second pipe has room for 2, so lower the limit to 2.
The third has room for 5, so the limit stays 2.
Return 2.`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of pipes on the supplied route."},example:`free = [4, 2, 5]
Output = 2`}],i=[{args:[[4,2,5]],want:2},{args:[[4,0]],want:0},{args:[[3]],want:3}],n={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,n as default,e as descriptionMarkdown,t as solutions};
