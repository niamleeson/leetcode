const e='A note consists only of parentheses and square brackets. Decide whether every opener is closed by the matching kind in the correct nesting order. An empty note is valid.\n\n**Examples**\n\n```text\nnote = "([])"\nOutput = true\n```\n\n```text\nnote = "([)]"\nOutput = false\n```',n=[{title:"Check a nested bracket note",intuition:"A closer belongs to the most recent opener that is still waiting.",approach:"Push openers. For a closer inspect and remove the top opener, rejecting mismatches. At the end the stack must be empty.",hints:["Can an early opening parenthesis be closed before a square bracket opened inside it?"],code:`function solve(note) {
    const waiting = [];
    for (const ch of note) {
        if (ch === '(' || ch === '[') {
            waiting.push(ch);
        } else {
            const need = ch === ')' ? '(' : '[';
            if (waiting.pop() !== need) return false;
        }
    }
    return waiting.length === 0;
}`,pythonCode:`def solve(note):
    waiting = []
    for ch in note:
        if ch in '([':
            waiting.append(ch)
        else:
            need = '(' if ch == ')' else '['
            if not waiting or waiting.pop() != need:
                return False
    return not waiting`,englishPseudocode:{javascript:`FUNCTION check a nested bracket note
    Begin with no waiting openers
    For each symbol:
        If it opens a pair, put it on top of the waiting openers
        Otherwise:
            Require the latest waiting opener to be the matching kind
            If it is absent or wrong, reject the note
            Remove the matched opener
    Accept exactly when no opener is left`,python:`FUNCTION check a nested bracket note
    Begin with no waiting openers
    For each symbol:
        If it opens a pair, put it on top of the waiting openers
        Otherwise:
            Require the latest waiting opener to be the matching kind
            If it is absent or wrong, reject the note
            Remove the matched opener
    Accept exactly when no opener is left`},walkthrough:`1. Read '([])'.
2. Put ( on the stack, then [.
3. The ] matches and removes [.
4. The ) matches and removes (.
5. The stack is empty, so return true.`,pythonWalkthrough:`1. Read '([])'.
2. Put ( on the stack, then [.
3. The ] matches and removes [.
4. The ) matches and removes (.
5. The stack is empty, so return true.`,explanation:"Opening order determines the reverse closing order. Extra openers also invalidate the note.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"length of the note"},example:`note = "([])"
Output = true`}],t=[{args:["([])"],want:!0},{args:["([)]"],want:!1},{args:[")"],want:!1},{args:["("],want:!1},{args:[""],want:!0}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
