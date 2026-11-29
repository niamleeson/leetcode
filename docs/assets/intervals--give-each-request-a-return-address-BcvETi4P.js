const e="You receive request values in their original order. Return [value, original position] pairs in increasing value order, with equal values ordered by their original positions.\n\n**Examples**\n\n```text\nqueries = [8, 2, 8]\nOutput = [[2, 1], [8, 0], [8, 2]]\n```\n\n```text\nqueries = []\nOutput = []\n```",t=[{title:"Give each request a return address",intuition:"Two equal requests belong to different callers. Attaching the original position keeps their identities through a sort.",approach:"Pair each request with its index before putting the pairs in query order.",hints:["Which original position goes with the second copy of an 8?"],code:`function solve(queries) {
    const pairs = queries.map((value, i) => [value, i]);
    pairs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    return pairs;
}`,pythonCode:`def solve(queries):
    pairs = [(value, i) for i, value in enumerate(queries)]
    pairs.sort()
    return pairs`,englishPseudocode:{javascript:`FUNCTION Give each request a return address
    Attach the original position to every request.
    Order the pairs by value, using original position for ties.
    Return the ordered pairs.`,python:`FUNCTION Give each request a return address
    Attach the original position to every request.
    Order the pairs by value, using original position for ties.
    Return the ordered pairs.`},walkthrough:`Values [8, 2, 8] give pairs [8, 0], [2, 1] and [8, 2].
Move the pair with value 2 to the front.
Return [[2, 1], [8, 0], [8, 2]].`,pythonWalkthrough:`Values [8, 2, 8] give pairs [8, 0], [2, 1] and [8, 2].
Move the pair with value 2 to the front.
Return [[2, 1], [8, 0], [8, 2]].`,explanation:"The value tells the sweep what to process. The attached index tells it where the resulting answer belongs.",timeComplexity:"O(Q log Q)",spaceComplexity:"O(Q)",variables:{Q:"Number of requests."},example:`queries = [8, 2, 8]
Output = [[2, 1], [8, 0], [8, 2]]`}],i=[{args:[[8,2,8]],want:[[2,1],[8,0],[8,2]]},{args:[[]],want:[]}],r={descriptionMarkdown:e,solutions:t,cases:i};export{i as cases,r as default,e as descriptionMarkdown,t as solutions};
