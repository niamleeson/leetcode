const e=`A repeating timer is first due at first and then once every positive gap units. Return all firing times strictly before cancelAt. Cancellation wins ties. Use integer times between 0 and 100.

**Examples**

\`\`\`text
first = 1
gap = 3
cancelAt = 7
Output = [1, 4]
\`\`\`

\`\`\`text
first = 5
gap = 2
cancelAt = 5
Output = []
\`\`\``,t=[{title:"List repeated callbacks up to cancellation",intuition:"Each time you schedule another firing you still have to check it against the cancellation boundary.",hints:["When the first firing is already too late, what should the list contain?"],approach:"Advance one firing at a time and stop at the cancellation boundary.",code:`function solve(first, gap, cancelAt) {
    const fired = [];
    for (let due = first; due < cancelAt; due += gap) fired.push(due);
    return fired;
}`,pythonCode:`def solve(first, gap, cancelAt):
    return list(range(first, cancelAt, gap))`,walkthrough:`For first 1, gap 3, and cancelAt 7, record 1 and 4.
The next firing would be 7. At the tie cancellation wins. Return [1, 4].`,pythonWalkthrough:`For first 1, gap 3, and cancelAt 7, record 1 and 4.
The next firing would be 7. At the tie cancellation wins. Return [1, 4].`,explanation:"The finite supplied time bound models cancellation without relying on real timers.",timeComplexity:"O(F + 1)",spaceComplexity:"O(F + 1)",variables:{F:"number of firings returned"},englishPseudocode:{javascript:`FUNCTION list repeated callbacks up to cancellation
    Begin with the first planned firing
    While it is strictly before cancellation:
        Record the firing and advance by one repeat interval
    Return all recorded times`,python:`FUNCTION list repeated callbacks up to cancellation
    Begin with the first planned firing
    While it is strictly before cancellation:
        Record the firing and advance by one repeat interval
    Return all recorded times`},example:`first = 1
gap = 3
cancelAt = 7
Output = [1, 4]`}],n=[{args:[1,3,7],want:[1,4]},{args:[5,2,5],want:[]},{args:[0,1,2],want:[0,1]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
