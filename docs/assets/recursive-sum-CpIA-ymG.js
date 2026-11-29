const e=`Given a whole number n from 0 to 50, use recursion to return the sum of all whole numbers from 0 through n. The caller needs one number as its answer.

**Examples**

\`\`\`text
n = 3  →  6
n = 0  →  0
\`\`\``,n=[{title:"Return the sum from a smaller call",code:`function sumTo(n) {
    if (n === 0) return 0;
    const smaller = sumTo(n - 1);
    return n + smaller;
}`,pythonCode:`def sum_to(n):
    if n == 0:
        return 0
    smaller = sum_to(n - 1)
    return n + smaller`,englishPseudocode:{javascript:`FUNCTION sum the whole numbers up to the given number
    If the current number is zero:
        Return zero
    Ask a smaller call for the sum through the preceding number
    Return that sum with the current number included`,python:`FUNCTION sum the whole numbers up to the given number
    If the current number is zero:
        Return zero
    Ask a smaller call for the sum through the preceding number
    Return that sum with the current number included`},intuition:"The sum through 3 is 3 more than the sum through 2. The same relationship works until zero.",approach:"Return zero at n = 0. Ask the smaller call for its sum and add the current n.",hints:["If you already know the sum through 2, what must you add to get the sum through 3?"],explanation:"The base call returns a number. Every waiting call receives that number in smaller, adds its own n, and returns the new sum to its caller.",walkthrough:`Call with 3. It needs the sum through 2.
    Call with 2. It needs the sum through 1.
        Call with 1. It needs the sum through 0.
            Call with 0. Return 0.
        For 1, smaller is 0. Return 1 + 0 = 1.
    For 2, smaller is 1. Return 2 + 1 = 3.
For 3, smaller is 3. Return 3 + 3 = 6.`,pythonWalkthrough:`Call with 3. It needs the sum through 2.
    Call with 2. It needs the sum through 1.
        Call with 1. It needs the sum through 0.
            Call with 0. Return 0.
        For 1, smaller is 0. Return 1 + 0 = 1.
    For 2, smaller is 1. Return 2 + 1 = 3.
For 3, smaller is 3. Return 3 + 3 = 6.`,timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1) stack",variables:{N:"N is the nonnegative input number."},timeComplexityBreakdown:{variables:"N is the nonnegative input number.",phases:[{label:"Visit the N + 1 numbers from N through zero",cost:"O(N + 1)"}],simplifications:["O(N + 1)"],note:"Each positive call makes one addition after its child returns."},example:`n = 3  →  6
n = 0  →  0`}],t={descriptionMarkdown:e,solutions:n};export{t as default,e as descriptionMarkdown,n as solutions};
