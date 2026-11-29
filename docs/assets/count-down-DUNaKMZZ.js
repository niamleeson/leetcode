const n=`Given a whole number n from 0 to 50, print every number from n down to 0, one number per line. Use a recursive call with a smaller number.

**Examples**

\`\`\`text
n = 2  →  print 2, 1, 0
n = 0  →  print 0
\`\`\``,t=[{title:"Print before the recursive call",code:`function countDown(n) {
    console.log(n);
    if (n === 0) return;
    countDown(n - 1);
}`,pythonCode:`def count_down(n):
    print(n)
    if n == 0:
        return
    count_down(n - 1)`,englishPseudocode:{javascript:`FUNCTION count down with number n
    Print n
    If n is zero:
        Return to the caller
    Count down with one less than n`,python:`FUNCTION count down with number n
    Print n
    If n is zero:
        Return to the caller
    Count down with one less than n`},intuition:"Each call has one number to print. A smaller call can print the rest.",approach:"Print the current number. Stop at zero. Otherwise repeat with the preceding number.",hints:["Which number should be printed without making another call?"],explanation:"Printing first includes zero in the output. Returning at zero prevents a call with a negative number. Every other call reduces n by one.",walkthrough:`Call with 2. Print 2. It is not zero, so call with 1.
    Call with 1. Print 1. It is not zero, so call with 0.
        Call with 0. Print 0. It is zero, so return.
    Resume the call with 1. It has no lines left, so return.
Resume the call with 2. It has no lines left, so return.
Printed in order: 2, 1, 0.`,pythonWalkthrough:`Call with 2. Print 2. It is not zero, so call with 1.
    Call with 1. Print 1. It is not zero, so call with 0.
        Call with 0. Print 0. It is zero, so return.
    Resume the call with 1. It has no lines left, so return.
Resume the call with 2. It has no lines left, so return.
Printed in order: 2, 1, 0.`,timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1) stack",variables:{N:"N is the nonnegative input number."},timeComplexityBreakdown:{variables:"N is the nonnegative input number.",phases:[{label:"Make and print from N + 1 calls",cost:"O(N + 1)"}],simplifications:["O(N + 1)"],note:"The deepest chain contains the calls from N through zero. Each prints one number."},example:`n = 2  →  print 2, 1, 0
n = 0  →  print 0`}],e={descriptionMarkdown:n,solutions:t};export{e as default,n as descriptionMarkdown,t as solutions};
