const e='Tokens are bounded integer strings or operators +, − (written "-"), and *. Evaluate the valid postfix expression with small integer intermediates.\n\n**Examples**\n\n```text\ntokens = ["5", "2", "-", "3", "*"]\nOutput = 9\n```\n\n```text\ntokens = ["2", "9", "-"]\nOutput = -7\n```',n=[{title:"Evaluate a mixed postfix note",intuition:"Operands consist of the last two finished values; the operation itself decides how they combine.",approach:"Push each numeric token. For an operator, pop the right operand and then the left one. Apply that operator in order and push its result. Return the final value.",hints:["Which popped value is on the left of a subtraction?"],code:`function solve(tokens) {
    const pile = [];
    for (const token of tokens) {
        if (token === "+" || token === "-" || token === "*") {
            const b = pile.pop();
            const a = pile.pop();
            if (token === "+") {
                pile.push(a + b);
            } else {
                if (token === "-") {
                    pile.push(a - b);
                } else {
                    pile.push(a * b);
                }
            }
        } else {
            pile.push(Number(token));
        }
    }
    return pile.at(-1);
}`,pythonCode:`def solve(tokens):
    pile = []
    for token in tokens:
        if token == "+" or token == "-" or token == "*":
            b = pile.pop()
            a = pile.pop()
            if token == "+":
                pile.append(a + b)
            elif token == "-":
                pile.append(a - b)
            else:
                pile.append(a * b)
        else:
            pile.append(int(token))
    return pile[-1]`,englishPseudocode:{javascript:`FUNCTION evaluate a mixed postfix note
    Push each numeric token
    For an operator, pop the right operand and then the left one
    Apply that operator in order and push its result
    Return the final value`,python:`FUNCTION evaluate a mixed postfix note
    Push each numeric token
    For an operator, pop the right operand and then the left one
    Apply that operator in order and push its result
    Return the final value`},walkthrough:`1. For ["5","2","-","3","*"], push 5 and 2.
2. Subtract the second from the first, leaving 3. Push another 3, then multiply the top two.
3. Return 9.`,pythonWalkthrough:`1. For ["5","2","-","3","*"], push 5 and 2.
2. Subtract the second from the first, leaving 3. Push another 3, then multiply the top two.
3. Return 9.`,explanation:"The stack stores numbers for complete subexpressions. Keeping that invariant avoids separate parsing of operator precedence.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of bounded-length tokens"},example:`tokens = ["5", "2", "-", "3", "*"]
Output = 9`}],t=[{args:[["5","2","-","3","*"]],want:9},{args:[["2","9","-"]],want:-7},{args:[["3","4","+"]],want:7}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
