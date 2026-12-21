const t='Write solve(digits). Split a string of one to three digits from 1 to 9 into numbers. Return the sum for every split. Try shorter first numbers first, using the same rule for the remaining digits. Keep repeated totals.\n\n**Examples**\n\n```text\nsolve("123")\nOutput = [6,24,15,123]\n```\n\n```text\nsolve("12")\nOutput = [3,12]\n```',e={question:"Why can “123” represent 15 letters?",answer:"Choose 12 as the first number. The remaining 3 makes 12 + 3 = 15. Each split is a possible original choice of hidden blocks."},i=[{title:"Try every way to read a digit run",code:`function solve(digits) {
    const totals = [];
    function visit(i, sum) {
        if (i === digits.length) {
            totals.push(sum);
            return;
        }
        let size = 0;
        for (let p = i; p < digits.length; p++) {
            size = size * 10 + Number(digits[p]);
            visit(p + 1, sum + size);
        }
    }
    visit(0, 0);
    return totals;
}`,pythonCode:`def solve(digits):
    totals = []
    def visit(i, total):
        if i == len(digits):
            totals.append(total)
            return
        size = 0
        for p in range(i, len(digits)):
            size = size * 10 + int(digits[p])
            visit(p + 1, total + size)
    visit(0, 0)
    return totals`,englishPseudocode:{javascript:`FUNCTION list possible hidden lengths
    Start an empty list of totals
    FUNCTION visit the next digit with a running sum
        If all digits are used, record the sum and return
        Start a number at zero
        For each possible ending digit
            Extend the number by one digit
            Visit the remaining digits with this number added
    Visit from index zero with zero sum
    Return the totals`,python:`FUNCTION list possible hidden lengths
    Start an empty list of totals
    FUNCTION visit the next digit with a running sum
        If all digits are used, record the sum and return
        Start a number at zero
        For each possible ending digit
            Extend the number by one digit
            Visit the remaining digits with this number added
    Visit from index zero with zero sum
    Return the totals`},walkthrough:"For “123”, first try size = 1 and visit “23”. Splitting the suffix gives 1 + 2 + 3 = 6 or 1 + 23 = 24. Back at the start, size grows to 12, then 123. Push 15 and 123. Return [6, 24, 15, 123].",pythonWalkthrough:"For “123”, visit(1, 1) appends 6 and 24 through its two continuations. Next visit(2, 12) appends 15. Finally visit(3, 123) appends 123. Return [6, 24, 15, 123].",intuition:"Every gap between digits may be a cut. Test each possible end of the first number, then solve the same smaller problem on the suffix.",approach:"Extend size one digit at a time. After each extension, use that size for this block and recurse from the next position.",hints:["What are the possible first numbers in “123”?","What should happen when the last number consumes every digit?"],explanation:"Each split has one first block and one split of the remaining suffix. Trying every endpoint and visiting all suffix splits therefore records each choice once. There are two choices for each gap between digits.",timeComplexity:"O(2^n)",spaceComplexity:"O(n) call stack plus O(2^n) output",variables:{n:"number of digits, at most three here"}}],n=[{args:["123"],want:[6,24,15,123]},{args:["12"],want:[3,12]},{args:["7"],want:[7]},{args:["111"],want:[3,12,12,111]},{args:["99"],want:[18,99]}],s={descriptionMarkdown:t,designCheck:e,solutions:i,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as designCheck,i as solutions};
