const e=`A hidden integer lies in the inclusive range [lo, hi]. You guessed a value g in this range. A truthful oracle replied higher, lower, or equal. Return the smallest and largest answers still possible. The reply is consistent with at least one answer.

**Examples**

\`\`\`text
lo = 1
hi = 9
g = 5
reply = "higher"
Output = [6, 9]
\`\`\`

\`\`\`text
lo = 1
hi = 9
g = 5
reply = "lower"
Output = [1, 4]
\`\`\``,n=[{title:"Keep the guesses allowed by one reply",intuition:"The oracle’s reply rules out the guess itself unless it is exactly right.",approach:"If the reply says higher, keep only candidates above the guess. If the reply says lower, keep only candidates below the guess. Otherwise the guess is the only candidate.",hints:["If the answer is higher, is the guess still possible?"],code:`function solve(lo, hi, g, reply) {
    if (reply === "higher") return [g + 1, hi];
    if (reply === "lower") return [lo, g - 1];
    return [g, g];
}`,pythonCode:`def solve(lo, hi, g, reply):
    if reply == "higher":
        return [g + 1, hi]
    if reply == "lower":
        return [lo, g - 1]
    return [g, g]`,englishPseudocode:{javascript:`FUNCTION Keep the guesses allowed by one reply with lo, hi, g, reply
    If the reply says higher, keep only candidates above the guess.
    If the reply says lower, keep only candidates below the guess.
    Otherwise the guess is the only candidate.`,python:`FUNCTION Keep the guesses allowed by one reply with lo, hi, g, reply
    If the reply says higher, keep only candidates above the guess.
    If the reply says lower, keep only candidates below the guess.
    Otherwise the guess is the only candidate.`},walkthrough:`1. The candidates begin at 1 and end at 9.
2. Higher than 5 eliminates 1 through 5.
3. Return [6, 9].`,pythonWalkthrough:`1. The candidates begin at 1 and end at 9.
2. Higher than 5 eliminates 1 through 5.
3. Return [6, 9].`,explanation:"The returned bounds preserve every value consistent with the supplied reply.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lo = 1
hi = 9
g = 5
reply = "higher"
Output = [6, 9]`}],t=[{args:[1,9,5,"higher"],want:[6,9]},{args:[1,9,5,"lower"],want:[1,4]},{args:[3,3,3,"equal"],want:[3,3]}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
