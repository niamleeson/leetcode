const e=`The test harness wraps secret in a comparison oracle. It replies higher, lower, or equal to each guess. The search helper can use only the oracle and the inclusive bounds lo and hi. Return the hidden integer, which is guaranteed to lie inside. This models a judge callback locally.

**Examples**

\`\`\`text
lo = 1
hi = 7
secret = 6
Output = 6
\`\`\`

\`\`\`text
lo = 4
hi = 4
secret = 4
Output = 4
\`\`\``,s=[{title:"Identify a hidden number with ordered replies",intuition:"The implementation being trained sees replies and bounds, while the surrounding harness supplies the hidden state.",approach:"SEARCH with an interval and a way to ask the judge. While candidates remain, guess the middle integer. Return the guess if confirmed. A higher reply keeps only larger candidates. A lower reply keeps only smaller ones. For the local example, answer guesses against the supplied secret. Start the search with that judge.",hints:["The implementation being trained sees replies and bounds, while the surrounding harness supplies the hidden state."],code:`function solve(lo, hi, secret) {
    function search(left, right, ask) {
        while (left <= right) {
            const guess = left + Math.floor((right - left) / 2);
            const reply = ask(guess);
            if (reply === "equal") return guess;
            if (reply === "higher") left = guess + 1;
            else right = guess - 1;
        }
    }
    return search(lo, hi, guess => guess === secret ? "equal" : guess < secret ? "higher" : "lower");
}`,pythonCode:`def solve(lo, hi, secret):
    def search(left, right, ask):
        while left <= right:
            guess = (left + right) // 2
            reply = ask(guess)
            if reply == "equal":
                return guess
            if reply == "higher":
                left = guess + 1
            else:
                right = guess - 1
    def ask(guess):
        if guess == secret:
            return "equal"
        return "higher" if guess < secret else "lower"
    return search(lo, hi, ask)`,englishPseudocode:{javascript:`FUNCTION Identify a hidden number with ordered replies
    SEARCH with an interval and a way to ask the judge.
        While candidates remain, guess the middle integer.
            Return the guess if confirmed.
            A higher reply keeps only larger candidates. A lower reply keeps only smaller ones.
    For the local example, answer guesses against the supplied secret. Start the search with that judge.`,python:`FUNCTION Identify a hidden number with ordered replies
    SEARCH with an interval and a way to ask the judge.
        While candidates remain, guess the middle integer.
            Return the guess if confirmed.
            A higher reply keeps only larger candidates. A lower reply keeps only smaller ones.
    For the local example, answer guesses against the supplied secret. Start the search with that judge.`},walkthrough:`1. In [1,7], guess 4. The judge replies higher, leaving [5,7].
2. Guess 6. The judge confirms it. Return 6.`,pythonWalkthrough:`1. In [1,7], guess 4. The judge replies higher, leaving [5,7].
2. Guess 6. The judge confirms it. Return 6.`,explanation:"Each reply either confirms the answer or removes the tested middle and the impossible half. A finite nonempty candidate interval eventually reveals the secret.",timeComplexity:"O(log N) oracle calls",spaceComplexity:"O(1)",variables:{N:"number of candidate integers"},example:`lo = 1
hi = 7
secret = 6
Output = 6`}],n=[{args:[1,7,6],want:6},{args:[4,4,4],want:4},{args:[-2,-2,-2],want:-2},{args:[-2,-1,-2],want:-2}],t={descriptionMarkdown:e,solutions:s,cases:n};export{n as cases,t as default,e as descriptionMarkdown,s as solutions};
