const e='Tokens are integer strings or +. The postfix expression is valid and produces one result. Return it.\n\n**Examples**\n\n```text\ntokens = ["2", "3", "+", "4", "+"]\nOutput = 9\n```\n\n```text\ntokens = ["-3"]\nOutput = -3\n```',n=[{title:"Evaluate an addition-only postfix note",intuition:"Each + combines the two most recently completed results.",approach:"For an integer token push its value. For a plus token pop two values and push their sum. Return the one remaining value.",hints:["Where does the result of a completed sum go?"],code:`function solve(tokens) {
    const pile = [];
    for (const token of tokens) {
        if (token === "+") {
            const b = pile.pop();
            const a = pile.pop();
            pile.push(a + b);
        } else {
            pile.push(Number(token));
        }
    }
    return pile.at(-1);
}`,pythonCode:`def solve(tokens):
    pile = []
    for token in tokens:
        if token == "+":
            b = pile.pop()
            a = pile.pop()
            pile.append(a + b)
        else:
            pile.append(int(token))
    return pile[-1]`,englishPseudocode:{javascript:`FUNCTION evaluate an addition-only postfix note
    For an integer token push its value
    For a plus token pop two values and push their sum
    Return the one remaining value`,python:`FUNCTION evaluate an addition-only postfix note
    For an integer token push its value
    For a plus token pop two values and push their sum
    Return the one remaining value`},walkthrough:`1. For ["2","3","+","4","+"], push 2 and 3. Their plus leaves 5.
2. Push 4, then the final plus combines 5 and 4.
3. Return 9.`,pythonWalkthrough:`1. For ["2","3","+","4","+"], push 2 and 3. Their plus leaves 5.
2. Push 4, then the final plus combines 5 and 4.
3. Return 9.`,explanation:"A completed expression behaves exactly like one numeric token for the operator that consumes it next.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of bounded-length tokens"},example:`tokens = ["2", "3", "+", "4", "+"]
Output = 9`}],t=[{args:[["2","3","+","4","+"]],want:9},{args:[["-3"]],want:-3}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
