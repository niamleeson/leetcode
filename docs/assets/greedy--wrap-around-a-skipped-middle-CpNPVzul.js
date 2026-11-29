const e=`A circular list has a given total. You must take every element except a given nonempty middle stretch, and at least one element remains. Return the sum you take.

**Examples**

\`\`\`text
total = 7
middleSum = -3
Output = 10
\`\`\`

\`\`\`text
total = 10
middleSum = 4
Output = 6
\`\`\``,t=[{title:"Wrap around a skipped middle",intuition:"The two ends together contain exactly the values outside the skipped stretch.",approach:"Remove the skipped contribution from the total. Return the sum of the two remaining ends.",hints:["The skipped stretch and the selected ends partition the list."],code:`function solve(total, middleSum) {
    return total - middleSum;
}`,pythonCode:`def solve(total, middleSum):
    return total - middleSum`,englishPseudocode:{javascript:`FUNCTION Wrap around a skipped middle
    Remove the skipped contribution from the total.
    Return the sum of the two remaining ends.`,python:`FUNCTION Wrap around a skipped middle
    Remove the skipped contribution from the total.
    Return the sum of the two remaining ends.`},walkthrough:`For [5, −3, 5], the total is 7.
Skip the middle sum −3. The ends add to 10.`,pythonWalkthrough:`For [5, −3, 5], the total is 7.
Skip the middle sum −3. The ends add to 10.`,explanation:"A very negative middle gives a large wraparound sum. Skipping the entire list would leave an invalid empty choice.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`total = 7
middleSum = -3
Output = 10`}],n=[{args:[7,-3],want:10},{args:[10,4],want:6}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
