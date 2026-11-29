const n=`Given a whole number n from 0 to 50, print every number from 0 up to n, one number per line. Use a recursive call with a smaller number.

**Examples**

\`\`\`text
n = 2  →  print 0, 1, 2
n = 0  →  print 0
\`\`\``,e=[{title:"Print after the recursive call",code:`function countUp(n) {
    if (n > 0) {
        countUp(n - 1);
    }
    console.log(n);
}`,pythonCode:`def count_up(n):
    if n > 0:
        count_up(n - 1)
    print(n)`,englishPseudocode:{javascript:`FUNCTION count up to the given number
    If the current number is above zero:
        First let a smaller call print everything from zero through the preceding number
    Print the current number`,python:`FUNCTION count up to the given number
    If the current number is above zero:
        First let a smaller call print everything from zero through the preceding number
    Print the current number`},intuition:"A call remembers its own number while it waits for a smaller call.",approach:"Visit the smaller number first if there is one. Print the current number when that call finishes.",hints:["Where should the print happen if the smallest number must appear first?"],explanation:"At zero, skip the recursive call and continue to print. Each waiting call then prints its own number as control returns to it.",walkthrough:`Call with 2. Since 2 is positive, call with 1 before printing.
    Call with 1. Since 1 is positive, call with 0 before printing.
        Call with 0. The condition is false. Print 0 and return.
    Resume the call with 1. Print 1 and return.
Resume the call with 2. Print 2 and return.
Printed in order: 0, 1, 2.`,pythonWalkthrough:`Call with 2. Since 2 is positive, call with 1 before printing.
    Call with 1. Since 1 is positive, call with 0 before printing.
        Call with 0. The condition is false. Print 0 and return.
    Resume the call with 1. Print 1 and return.
Resume the call with 2. Print 2 and return.
Printed in order: 0, 1, 2.`,timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1) stack",variables:{N:"N is the nonnegative input number."},timeComplexityBreakdown:{variables:"N is the nonnegative input number.",phases:[{label:"Make and print from N + 1 calls",cost:"O(N + 1)"}],simplifications:["O(N + 1)"],note:"The deepest chain contains the calls from N through zero. Each prints one number."},example:`n = 2  →  print 0, 1, 2
n = 0  →  print 0`}],t={descriptionMarkdown:n,solutions:e};export{t as default,n as descriptionMarkdown,e as solutions};
