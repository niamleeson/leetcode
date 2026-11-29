const e=`Two words agree throughout their shared length. Given only their lengths, return whether the first word may appear before or equal to the second in dictionary order.

**Examples**

\`\`\`text
first_length = 3
second_length = 2
Output = false
\`\`\`

\`\`\`text
first_length = 2
second_length = 3
Output = true
\`\`\`

\`\`\`text
first_length = 2
second_length = 2
Output = true
\`\`\``,t=[{title:"Decide a prefix tie",intuition:"When all shared positions agree, the shorter word is a prefix of the longer one and appears first.",approach:"Use the lengths to determine which word ends first after all shared letters agree.",hints:["Which word ends while the other still has a letter?"],code:`function solve(firstLength, secondLength) {
    return firstLength <= secondLength;
}`,pythonCode:`def solve(first_length, second_length):
    return first_length <= second_length`,englishPseudocode:{javascript:`FUNCTION decide a prefix tie
    Compare the word lengths
    Return true if the first word ends no later than the second`,python:`FUNCTION decide a prefix tie
    Compare the word lengths
    Return true if the first word ends no later than the second`},walkthrough:`A first word of length 3 and a second of length 2 agree in their first two positions.
The second word is the shorter prefix, so it belongs first.
Return false.`,pythonWalkthrough:`A first word of length 3 and a second of length 2 agree in their first two positions.
The second word is the shorter prefix, so it belongs first.
Return false.`,explanation:"This rule is reached only when there was no earlier disagreement about letter order.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`first_length = 3
second_length = 2
Output = false`}],n=[{args:[3,2],want:!1},{args:[2,3],want:!0},{args:[2,2],want:!0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
