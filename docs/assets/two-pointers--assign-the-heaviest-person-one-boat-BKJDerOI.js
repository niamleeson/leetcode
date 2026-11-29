const t=`In a sorted list of positive weights, two distinct endpoints mark the unassigned people. Every person fits alone and a boat holds at most two. Return the next [left, right] after giving the heaviest person a boat, taking the lightest along if possible.

**Examples**

\`\`\`text
weights = [1, 2, 4]
left = 0
right = 2
limit = 5
Output = [1, 1]
\`\`\`

\`\`\`text
weights = [2, 3, 4]
left = 0
right = 2
limit = 5
Output = [0, 1]
\`\`\``,e=[{title:"Assign the heaviest person one boat",intuition:"The heaviest must get a boat. The lightest is the easiest possible partner to fit alongside.",approach:"If the lightest fits with the heaviest, assign both to the boat and advance the light end. Return the remaining endpoints.",hints:["If the lightest cannot fit, which other person could?"],code:`function solve(weights, left, right, limit) {
    if (weights[left] + weights[right] <= limit) {
        left += 1;
    }
    right -= 1;
    return [left, right];
}`,pythonCode:`def solve(weights, left, right, limit):
    if weights[left] + weights[right] <= limit:
        left += 1
    right -= 1
    return [left, right]`,englishPseudocode:{javascript:`FUNCTION assign the heaviest person one boat
    If the lightest fits with the heaviest, assign both to the boat and advance the light end
    Move past the heaviest person in every case
    Return the remaining endpoints`,python:`FUNCTION assign the heaviest person one boat
    If the lightest fits with the heaviest, assign both to the boat and advance the light end
    Move past the heaviest person in every case
    Return the remaining endpoints`},walkthrough:`In [1, 2, 4] the endpoints weigh 1 and 4.
Together they weigh 5, within limit 5, so assign both.
Only index 1 remains. Return [1, 1].`,pythonWalkthrough:`In [1, 2, 4] the endpoints weigh 1 and 4.
Together they weigh 5, within limit 5, so assign both.
Only index 1 remains. Return [1, 1].`,explanation:"When the pair fits, using the lightest alongside the heaviest is safe: any former partner of the lightest is no heavier than this boat’s heaviest person.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`weights = [1, 2, 4]
left = 0
right = 2
limit = 5
Output = [1, 1]`}],n=[{args:[[1,2,4],0,2,5],want:[1,1]},{args:[[2,3,4],0,2,5],want:[0,1]}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
