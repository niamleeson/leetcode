const t=`Use the same counter factory to create two counters with independent starting values a and b. Call the first, then the second, then the first again. Return the three answers.

**Examples**

\`\`\`text
a = 4
b = 9
Output = [4, 9, 5]
\`\`\`

\`\`\`text
a = 0
b = 0
Output = [0, 0, 1]
\`\`\``,e=[{title:"Keep two counters independent",intuition:"Each call to a factory creates a separate place to store its captured state.",approach:"Call the factory twice, save both returned functions, and alternate the three calls in the requested order.",hints:["Which counter should notice that you called the first one?"],code:`function solve(a, b) {
    function make(start) {
        return function count() {
            const value = start;
            start++;
            return value;
        };
    }
    const first = make(a);
    const second = make(b);
    return [first(), second(), first()];
}`,pythonCode:`def solve(a, b):
    def make(start):
        def count():
            nonlocal start
            value = start
            start += 1
            return value
        return count
    first = make(a)
    second = make(b)
    return [first(), second(), first()]`,englishPseudocode:{javascript:`FUNCTION keep two counters independent
    FUNCTION make a counter with its own starting value:
        Return a function that advances this saved value after remembering the answer
    Make one counter for each input
    Call the first, the second, and the first again
    Return those three results`,python:`FUNCTION keep two counters independent
    FUNCTION make a counter with its own starting value:
        Return a function that advances this saved value after remembering the answer
    Make one counter for each input
    Call the first, the second, and the first again
    Return those three results`},walkthrough:`Start the counters at 4 and 9.
The first call returns 4 and advances only the first counter.
The second returns 9. The next first-counter call returns 5.
Return [4, 9, 5].`,pythonWalkthrough:`Start the counters at 4 and 9.
The first call returns 4 and advances only the first counter.
The second returns 9. The next first-counter call returns 5.
Return [4, 9, 5].`,explanation:"The first function can advance its own variable without changing what the second function will return.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 4
b = 9
Output = [4, 9, 5]`}],n=[{args:[4,9],want:[4,9,5]},{args:[0,0],want:[0,0,1]},{args:[-1,2],want:[-1,2,0]}],a={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,a as default,t as descriptionMarkdown,e as solutions};
