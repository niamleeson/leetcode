const e="Try the whole-number lengths from 1 through n and return those that form full rows from n tiles. Use 1 through 100 tiles.\n\n**Examples**\n\n```text\nn = 6\nOutput = [1, 2, 3, 6]\n```\n\n```text\nn = 1\nOutput = [1]\n```",n=[{title:"List the usable row lengths",intuition:"A complete search is safe when each possible length occurs once in the candidate list.",approach:"Try each row length once, saving only candidates that use every tile.",hints:["Where should the search start and end to include a single long row?"],code:`function solve(n) {
    const lengths = [];
    for (let d = 1; d <= n; d++) {
        if (n % d === 0) lengths.push(d);
    }
    return lengths;
}`,pythonCode:`def solve(n):
    return [d for d in range(1, n + 1) if n % d == 0]`,englishPseudocode:{javascript:`FUNCTION list the usable row lengths
    Visit every candidate length from one through the tile count
        Save a candidate exactly when it leaves no tile over
    Return the saved lengths in order`,python:`FUNCTION list the usable row lengths
    Visit every candidate length from one through the tile count
        Save a candidate exactly when it leaves no tile over
    Return the saved lengths in order`},walkthrough:`For 6 tiles try 1, 2, 3, 4, 5 and 6.
Lengths 1, 2, 3 and 6 leave nothing over. Lengths 4 and 5 leave 2 and 1.
Return [1, 2, 3, 6].`,pythonWalkthrough:`For 6 tiles try 1, 2, 3, 4, 5 and 6.
Lengths 1, 2, 3 and 6 leave nothing over. Lengths 4 and 5 leave 2 and 1.
Return [1, 2, 3, 6].`,explanation:"Trying every integer from one through the tile count includes all possible exact row lengths.",timeComplexity:"O(N)",spaceComplexity:"O(K)",variables:{N:"number of tiles and candidates tested",K:"number of lengths returned"},example:`n = 6
Output = [1, 2, 3, 6]`}],t=[{args:[6],want:[1,2,3,6]},{args:[1],want:[1]},{args:[7],want:[1,7]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
