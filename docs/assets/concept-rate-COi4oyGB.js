const e=`Each hour adds the same amount rate to the balance. Return the balance after hours whole hours. All values are small integers and hours is nonnegative.

**Examples**

\`\`\`text
balance = 8
rate = 3
hours = 4
Output = 20
\`\`\`

\`\`\`text
balance = 7
rate = 2
hours = 0
Output = 7
\`\`\``,n=[{title:"Add the earnings for several hours",intuition:"A constant change repeated for several periods can be combined into one change.",approach:"Multiply the hourly rate by the number of paid hours and add the earnings to the opening balance.",hints:["Before adding the earnings, which part of the balance was already there?"],code:`function solve(balance, rate, hours) {
    return balance + rate * hours;
}`,pythonCode:`def solve(balance, rate, hours):
    return balance + rate * hours`,englishPseudocode:{javascript:`FUNCTION add the earnings for several hours
    Find the total change from the fixed hourly rate
    Apply that change to the opening balance
    Return the final balance`,python:`FUNCTION add the earnings for several hours
    Find the total change from the fixed hourly rate
    Apply that change to the opening balance
    Return the final balance`},walkthrough:`Start with 8, earn 3 per hour, and work 4 hours.
The four credits are worth 12. Add them to the opening 8 and return 20.`,pythonWalkthrough:`Start with 8, earn 3 per hour, and work 4 hours.
The four credits are worth 12. Add them to the opening 8 and return 20.`,explanation:"The opening amount is included once, regardless of how many hourly credits occur.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`balance = 8
rate = 3
hours = 4
Output = 20`}],a=[{args:[8,3,4],want:20},{args:[7,2,0],want:7},{args:[4,-1,2],want:2}],t={descriptionMarkdown:e,solutions:n,cases:a};export{a as cases,t as default,e as descriptionMarkdown,n as solutions};
