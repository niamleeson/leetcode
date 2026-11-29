const e="Create a counter that returns its current integer and then increases it. Call the same counter twice and return the two results. All integers in these exercises are small.\n\n**Examples**\n\n```text\nstart = 4\nOutput = [4, 5]\n```\n\n```text\nstart = 0\nOutput = [0, 1]\n```",t=[{title:"Call the same counter twice",intuition:"The counter keeps one variable alive between calls. Each call reads the old value before updating it.",approach:"Create one inner function that reads and advances its saved number. Call that function twice.",hints:["Does the second call see the initial number or the number saved by the first call?"],code:`function solve(start) {
    let next = start;
    function count() {
        const value = next;
        next++;
        return value;
    }
    return [count(), count()];
}`,pythonCode:`def solve(start):
    next_value = start
    def count():
        nonlocal next_value
        value = next_value
        next_value += 1
        return value
    return [count(), count()]`,englishPseudocode:{javascript:`FUNCTION call the same counter twice
    Store the starting number
    FUNCTION count:
        Remember the current number for this caller
        Advance the saved number before returning the remembered value
    Call the same counter twice and return its answers`,python:`FUNCTION call the same counter twice
    Store the starting number
    FUNCTION count:
        Remember the current number for this caller
        Advance the saved number before returning the remembered value
    Call the same counter twice and return its answers`},walkthrough:`Start at 4. The first call returns 4 and saves 5.
The second call returns 5 and saves 6.
Return [4, 5].`,pythonWalkthrough:`Start at 4. The first call returns 4 and saves 5.
The second call returns 5 and saves 6.
Return [4, 5].`,explanation:"The inner function retains access to the same saved number after its first call finishes.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`start = 4
Output = [4, 5]`}],n=[{args:[4],want:[4,5]},{args:[0],want:[0,1]},{args:[-2],want:[-2,-1]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
