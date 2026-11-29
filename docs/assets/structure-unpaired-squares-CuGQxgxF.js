const e="There are n switches numbered 1 through n, initially off. Each switch is toggled once per positive divisor of its label. Return how many finish on. For this exercise n is between 0 and 100. Use the fact that unequal factor pairs toggle twice.\n\n**Examples**\n\n```text\nn = 10\nOutput = 3\n```\n\n```text\nn = 0\nOutput = 0\n```",t=[{title:"Count switches with an unpaired divisor",intuition:"Only a square label has a factor without a distinct partner. Its final toggle remains.",hints:["Which labels have the same factor twice in their middle pair?"],approach:"Count successive square labels while they are within the limit.",explanation:"The same count equals the integer square root of n.",code:`function solve(n) {
    let count = 0;
    for (let root = 1; root * root <= n; root++) {
        count++;
    }
    return count;
}`,pythonCode:`def solve(n):
    count = 0
    root = 1
    while root * root <= n:
        count += 1
        root += 1
    return count`,englishPseudocode:{javascript:`FUNCTION count switches with an unpaired divisor
    Start with no switches on.
    For each positive square within the labels:
        Count its single unpaired toggle.
    Return the number counted.`,python:`FUNCTION count switches with an unpaired divisor
    Start with no switches on.
    For each positive square within the labels:
        Count its single unpaired toggle.
    Return the number counted.`},walkthrough:`For n = 10, square labels 1, 4 and 9 each keep one unmatched divisor.
The next square is 16, beyond the labels. Return 3.`,pythonWalkthrough:`For n = 10, square labels 1, 4 and 9 each keep one unmatched divisor.
The next square is 16, beyond the labels. Return 3.`,timeComplexity:"O(√N)",spaceComplexity:"O(1)",variables:{N:"Number of switches."},example:`n = 10
Output = 3`}],n=[{args:[10],want:3},{args:[0],want:0},{args:[1],want:1},{args:[15],want:3}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
