const n='A string contains only (, ), [ and ]. Return the index of the first closer that cannot match the most recent opener. If only unclosed openers remain, return the string length; return −1 if fully balanced.\n\n**Examples**\n\n```text\nmarks = "([)]"\nOutput = 2\n```\n\n```text\nmarks = "(()"\nOutput = 3\n```',e=[{title:"Locate the first invalid closing mark",intuition:"Nested bracket types require remembering which opener must close next.",approach:"Push each opening mark. On a closing mark, return its position if the stack is empty or the top is the wrong type. Pop a matching opener. At the end, report any unfinished openers or successful balance.",hints:["Can a closing mark match an opener below the top?"],code:`function solve(marks) {
    const pile = [];
    for (let i = 0; i < marks.length; i++) {
        const ch = marks[i];
        if (ch === "(" || ch === "[") {
            pile.push(ch);
        } else {
            const want = ch === ")" ? "(" : "[";
            if (pile.length === 0 || pile.at(-1) !== want) {
                return i;
            }
            pile.pop();
        }
    }
    if (pile.length > 0) {
        return marks.length;
    }
    return -1;
}`,pythonCode:`def solve(marks):
    pile = []
    for i in range(len(marks)):
        ch = marks[i]
        if ch == "(" or ch == "[":
            pile.append(ch)
        else:
            want = "(" if ch == ")" else "["
            if len(pile) == 0 or pile[-1] != want:
                return i
            pile.pop()
    if len(pile) > 0:
        return len(marks)
    return -1`,englishPseudocode:{javascript:`FUNCTION locate the first invalid closing mark
    Push each opening mark
    On a closing mark, return its position if the stack is empty or the top is the wrong type
    Pop a matching opener
    At the end, report any unfinished openers or successful balance`,python:`FUNCTION locate the first invalid closing mark
    Push each opening mark
    On a closing mark, return its position if the stack is empty or the top is the wrong type
    Pop a matching opener
    At the end, report any unfinished openers or successful balance`},walkthrough:`1. For "([)]", push ( at 0 and [ at 1.
2. At 2 the ) needs (, but [ is on top. Return 2.`,pythonWalkthrough:`1. For "([)]", push ( at 0 and [ at 1.
2. At 2 the ) needs (, but [ is on top. Return 2.`,explanation:"The earliest incompatible closer cannot be repaired by reading further text.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of bracket marks"},example:`marks = "([)]"
Output = 2`}],t=[{args:["([)]"],want:2},{args:["(()"],want:3},{args:["[]()"],want:-1}],r={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,r as default,n as descriptionMarkdown,e as solutions};
