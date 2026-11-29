const e="Return all positive perfect squares at most n in ascending order. Here n is a nonnegative integer.\n\n**Examples**\n\n```text\nn = 10\nOutput = [1, 4, 9]\n```\n\n```text\nn = 0\nOutput = []\n```",t=[{title:"List the square-valued coins",intuition:"Each square is one allowed move toward the target sum.",approach:"Starting at one, examine successive positive integers. Return the allowed moves.",hints:["Stop as soon as the next square is too large."],code:`function solve(n) {
    const squares = [];
    for (let x = 1; x * x <= n; x++) squares.push(x * x);
    return squares;
}`,pythonCode:`def solve(n):
    squares = []
    x = 1
    while x * x <= n:
        squares.append(x * x)
        x += 1
    return squares`,englishPseudocode:{javascript:`FUNCTION List the square-valued coins
    Starting at one, examine successive positive integers.
        Keep the square while it fits in the target.
    Return the allowed moves.`,python:`FUNCTION List the square-valued coins
    Starting at one, examine successive positive integers.
        Keep the square while it fits in the target.
    Return the allowed moves.`},walkthrough:`At 10, the squares of 1, 2 and 3 fit: 1, 4, 9.
The square of 4 is 16, so stop.`,pythonWalkthrough:`At 10, the squares of 1, 2 and 3 fit: 1, 4, 9.
The square of 4 is 16, so stop.`,explanation:"Once the allowed square values are listed, minimizing their count is the same recurrence as coin change.",timeComplexity:"O(√N)",spaceComplexity:"O(√N) including the returned list",variables:{N:"Target integer."},example:`n = 10
Output = [1, 4, 9]`}],n=[{args:[10],want:[1,4,9]},{args:[0],want:[]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
