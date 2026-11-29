const e=`Move a three-position window forward one place. Remove the departing score and identify the largest surviving score by hand.

window contains exactly three scores from oldest to newest. Report survivors before adding the incoming candidate.

**Examples**

\`\`\`text
window = [9, 4, 6]
Output = [[4, 6], 6]
\`\`\`

\`\`\`text
window = [-1, -7, -3]
Output = [[-7, -3], -3]
\`\`\``,n=[{title:"Expire one predecessor",intuition:"The window moves one position, which expires its leftmost candidate regardless of that candidate’s value.",approach:"Drop the oldest position before reading the maximum of the two surviving scores. Keep their original time order in the return value.",hints:["A high score still expires when its position becomes too old."],code:`function solve(window) {
    const surviving = window.slice(1);
    return [surviving, Math.max(surviving[0], surviving[1])];
}`,pythonCode:`def solve(window):
    surviving = window[1:]
    return [surviving, max(surviving)]`,englishPseudocode:{javascript:`FUNCTION expire one predecessor
    Remove the oldest of the three previous candidate scores
    Compare the two scores that remain
    Return the survivors in their original order and their maximum`,python:`FUNCTION expire one predecessor
    Remove the oldest of the three previous candidate scores
    Compare the two scores that remain
    Return the survivors in their original order and their maximum`},walkthrough:`The candidates in time order are [9,4,6].
On advancing, the 9 is too old and expires.
The survivors are [4,6], with maximum 6.
Return [[4,6],6].`,pythonWalkthrough:`The candidates in time order are [9,4,6].
On advancing, the 9 is too old and expires.
The survivors are [4,6], with maximum 6.
Return [[4,6],6].`,explanation:"Expiry is decided by age. Once the first position leaves the three-place window its score cannot compete, even when it was the previous maximum.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`window = [9, 4, 6]
Output = [[4, 6], 6]`}],i=[{args:[[9,4,6]],want:[[4,6],6]},{args:[[-1,-7,-3]],want:[[-7,-3],-3]}],t={descriptionMarkdown:e,solutions:n,cases:i};export{i as cases,t as default,e as descriptionMarkdown,n as solutions};
