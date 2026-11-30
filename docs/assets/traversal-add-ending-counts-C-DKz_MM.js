const t="For each endpoint in a short word, you are given the three latest positions up to that endpoint. Return the total number of slices containing all three letters. A missing position is -1.\n\n**Examples**\n\n```text\nrows = [[0, -1, -1], [0, 1, -1], [0, 1, 2], [3, 1, 2]]\nOutput = 3\n```\n\n```text\nrows = [[0, -1, -1], [0, 1, -1]]\nOutput = 0\n```",e=[{title:"Add the contributions of successive endpoints",intuition:"Each slice has exactly one right endpoint. Add the counts for separate endpoints without removing earlier contributions.",approach:"Compute the number of valid starts for each supplied triple and accumulate the counts as the right endpoint advances.",hints:["Could a slice ending yesterday also end today?"],code:`function solve(rows) {
    let total = 0;
    for (const [a, b, c] of rows) {
        total += Math.min(a, b, c) + 1;
    }
    return total;
}`,pythonCode:`def solve(rows):
    total = 0
    for a, b, c in rows:
        total += min(a, b, c) + 1
    return total`,englishPseudocode:{javascript:`FUNCTION add the contributions of successive endpoints
    Start with zero complete slices
    For each endpoint’s three latest positions
        Count the starts that include all three letters
        Add those starts to the total for all endpoints
    Return the total`,python:`FUNCTION add the contributions of successive endpoints
    Start with zero complete slices
    For each endpoint’s three latest positions
        Count the starts that include all three letters
        Add those starts to the total for all endpoints
    Return the total`},explanation:"Two slices that have different right endpoints are different even when their text is equal. Adding endpoint counts preserves both occurrences.",walkthrough:"For the word abca, the supplied rows are [0,-1,-1], [0,1,-1], [0,1,2], [3,1,2]. They contribute 0,0,1,2 starts respectively. Return 3.",pythonWalkthrough:"For the word abca, the supplied rows are [0,-1,-1], [0,1,-1], [0,1,2], [3,1,2]. They contribute 0,0,1,2 starts respectively. Return 3.",example:`rows = [[0, -1, -1], [0, 1, -1], [0, 1, 2], [3, 1, 2]]
Output = 3`,timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of endpoint rows"}}],n=[{args:[[[0,-1,-1],[0,1,-1],[0,1,2],[3,1,2]]],want:3},{args:[[[0,-1,-1],[0,1,-1]]],want:0}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
