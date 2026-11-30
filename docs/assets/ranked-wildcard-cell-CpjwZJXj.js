const e=`You are matching a nonempty text prefix. Given its final letter, the pattern's final token, and three shorter-prefix results, return whether these prefixes match. Diagonal omits both final symbols. Left omits the token. Above omits the letter.

**Examples**

~~~text
letter = "b"
token = "*"
diagonal = false
left = false
above = true
Output = true
~~~

~~~text
letter = "b"
token = "a"
diagonal = true
left = true
above = true
Output = false
~~~`,t=[{args:["b","*",!1,!1,!0],want:!0},{args:["b","a",!0,!0,!0],want:!1},{args:["b","?",!0,!1,!1],want:!0},{args:["a","*",!0,!1,!1],want:!1}],n=[{title:"Fill one wildcard match cell",intuition:"A literal consumes one letter. A star either disappears or keeps matching after consuming one more letter.",approach:`If the token is a star
    Accept either skipping it or letting it eat one more letter
Otherwise require the preceding prefixes to match and the token to accept this letter`,hints:["Which neighbor keeps the star available?"],code:`function solve(letter, token, diagonal, left, above) {
    if (token === '*') return left || above;
    return diagonal && (token === '?' || token === letter);
}`,pythonCode:`def solve(letter, token, diagonal, left, above):
    if token == '*':
        return left or above
    return diagonal and (token == '?' or token == letter)`,englishPseudocode:{javascript:`FUNCTION fill one wildcard match cell
    If the token is a star
        Accept either skipping it or letting it eat one more letter
    Otherwise require the preceding prefixes to match and the token to accept this letter`,python:`FUNCTION fill one wildcard match cell
    If the token is a star
        Accept either skipping it or letting it eat one more letter
    Otherwise require the preceding prefixes to match and the token to accept this letter`},walkthrough:"For letter b and a star, skipping the star fails. The shorter text already matched with the star present, so the star can consume b. Return true.",pythonWalkthrough:"For letter b and a star, skipping the star fails. The shorter text already matched with the star present, so the star can consume b. Return true.",explanation:"A literal consumes one letter. A star either disappears or keeps matching after consuming one more letter. For letter b and a star, skipping the star fails. The shorter text already matched with the star present, so the star can consume b. Return true.",example:`letter = "b"
token = "*"
diagonal = false
left = false
above = true
Output = true`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],r={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
