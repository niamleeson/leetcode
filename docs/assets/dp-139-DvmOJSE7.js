const t=`Give 1 through 26 their usual letter mapping. At the start of “27”, identify the legal next token. Repeat for “12”.

digits contains decimal digits. Return legal first tokens as strings, shorter first.

**Examples**

\`\`\`text
digits = "27"
Output = ["2"]
\`\`\`

\`\`\`text
digits = "12"
Output = ["1", "12"]
\`\`\`

\`\`\`text
digits = "06"
Output = []
\`\`\``,e=[{title:"Decode a digit or a pair",intuition:"Codes are the decimal spellings of 1 through 26. A nonzero first digit makes a valid single token, and only some two-digit prefixes also fit.",approach:"Extract a one-digit choice first, then examine the first two digits together when available.",hints:["What is the largest legal two-digit token?"],code:`function solve(digits) {
    let tokens = [];
    if (digits.length === 0 || digits[0] === "0") {
        return tokens;
    }
    tokens.push(digits[0]);
    if (digits.length >= 2 && Number(digits.slice(0, 2)) <= 26) {
        tokens.push(digits.slice(0, 2));
    }
    return tokens;
}`,pythonCode:`def solve(digits):
    tokens = []
    if len(digits) == 0 or digits[0] == "0":
        return tokens
    tokens.append(digits[0])
    if len(digits) >= 2 and int(digits[:2]) <= 26:
        tokens.append(digits[:2])
    return tokens`,englishPseudocode:{javascript:`FUNCTION list legal first numeric tokens
    If no digit remains or the first digit is zero, return no choices
    Record the first digit as a token
    When two digits remain and the pair is at most twenty-six, also record that pair
    Return the tokens`,python:`FUNCTION list legal first numeric tokens
    If no digit remains or the first digit is zero, return no choices
    Record the first digit as a token
    When two digits remain and the pair is at most twenty-six, also record that pair
    Return the tokens`},walkthrough:`1. Read 2 at the start of 27. It is a valid one-digit code.
2. The pair 27 exceeds 26 and cannot be used.
3. Return ["2"].`,pythonWalkthrough:`1. Read 2 at the start of 27. It is a valid one-digit code.
2. The pair 27 exceeds 26 and cannot be used.
3. Return ["2"].`,explanation:"Returning strings preserves the token boundaries that leave different suffixes, which makes them usable as the next counting choices.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`digits = "27"
Output = ["2"]`}],i=[{args:["27"],want:["2"]},{args:["12"],want:["1","12"]},{args:["06"],want:[]}],n={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,n as default,t as descriptionMarkdown,e as solutions};
