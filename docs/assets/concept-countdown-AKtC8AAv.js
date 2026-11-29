const e="A counter shows a nonnegative integer n at most 20. Record its value just before each decrement. Stop when it reaches zero, and return the recorded numbers.\n\n**Examples**\n\n```text\nn = 3\nOutput = [3, 2, 1]\n```\n\n```text\nn = 0\nOutput = []\n```",n=[{title:"Drain a small counter",intuition:"The loop can decide whether to take another step just by reading the remaining count.",approach:"Append the current count and decrement it while the count is positive.",hints:["Should zero be recorded if decrements happen only when something remains?"],code:`function solve(n) {
    const seen = [];
    while (n > 0) {
        seen.push(n);
        n--;
    }
    return seen;
}`,pythonCode:`def solve(n):
    seen = []
    while n > 0:
        seen.append(n)
        n -= 1
    return seen`,englishPseudocode:{javascript:`FUNCTION drain a small counter
    While the counter is positive:
        Record its current value
        Use one unit
    Return the values recorded before the counter emptied`,python:`FUNCTION drain a small counter
    While the counter is positive:
        Record its current value
        Use one unit
    Return the values recorded before the counter emptied`},walkthrough:`Starting with 3, record 3 and reduce to 2.
Record 2 and reduce to 1. Record 1 and reduce to 0.
The condition now fails. Return [3, 2, 1].`,pythonWalkthrough:`Starting with 3, record 3 and reduce to 2.
Record 2 and reduce to 1. Record 1 and reduce to 0.
The condition now fails. Return [3, 2, 1].`,explanation:"Decrementing moves the counter toward zero, so the loop terminates after recording every positive value.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"initial counter value and number of recorded values"},example:`n = 3
Output = [3, 2, 1]`}],t=[{args:[3],want:[3,2,1]},{args:[0],want:[]},{args:[1],want:[1]}],o={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,o as default,e as descriptionMarkdown,n as solutions};
