const e=`A balance and a credit are small integers. Return the balance after applying the credit once. A negative credit is a debit.

**Examples**

\`\`\`text
balance = 8
credit = -3
Output = 5
\`\`\`

\`\`\`text
balance = 0
credit = 4
Output = 4
\`\`\``,t=[{title:"Apply one credit to a balance",intuition:"Adding a signed change works for both money gained and money spent.",approach:"Add the signed credit once to the opening balance.",hints:["What should a debit do to the starting balance?"],code:`function solve(balance, credit) {
    return balance + credit;
}`,pythonCode:`def solve(balance, credit):
    return balance + credit`,englishPseudocode:{javascript:`FUNCTION apply one credit to a balance
    Start from the existing balance
    Apply the signed change once and return the updated balance`,python:`FUNCTION apply one credit to a balance
    Start from the existing balance
    Apply the signed change once and return the updated balance`},walkthrough:`Start at 8 and apply a credit of −3.
The debit removes 3 from the balance. Return 5.`,pythonWalkthrough:`Start at 8 and apply a credit of −3.
The debit removes 3 from the balance. Return 5.`,explanation:"A credit of zero preserves the balance. A debit lowers it by the debit’s magnitude.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`balance = 8
credit = -3
Output = 5`}],n=[{args:[8,-3],want:5},{args:[0,4],want:4},{args:[2,0],want:2}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
