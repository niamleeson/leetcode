const e=`Given earlier distinct integers, a new value, and a target sum, return the index of the earlier value that pairs with the new value, or −1.

**Examples**

\`\`\`text
earlier = [6, 4]
value = 5
target = 9
Output = 1
\`\`\`

\`\`\`text
earlier = [4]
value = 3
target = 9
Output = -1
\`\`\``,n=[{title:"Find the earlier partner",intuition:"Once one addend is fixed, there is only one value to look for.",approach:"Find the partner that completes the target. Return minus one if no partner occurred.",hints:["What must be added to the current value to reach the target?"],code:`function solve(earlier, value, target) {
    const needed = target - value;
    for (let i = 0; i < earlier.length; i++) {
        if (earlier[i] === needed) {
            return i;
        }
    }
    return -1;
}`,pythonCode:`def solve(earlier, value, target):
    needed = target - value
    for i in range(len(earlier)):
        if earlier[i] == needed:
            return i
    return -1`,englishPseudocode:{javascript:`FUNCTION find the earlier partner
    Find the partner that completes the target
    For each earlier position:
        If it holds that partner, return the position
    Return minus one if no partner occurred`,python:`FUNCTION find the earlier partner
    Find the partner that completes the target
    For each earlier position:
        If it holds that partner, return the position
    Return minus one if no partner occurred`},walkthrough:`The new value is 5 and the target is 9, so look for 4.
Index 0 contains 6. Index 1 contains 4.
Return 1.`,pythonWalkthrough:`The new value is 5 and the target is 9, so look for 4.
Index 0 contains 6. Index 1 contains 4.
Return 1.`,explanation:"The current position cannot pair with itself because the search covers only earlier entries. Saving earlier indices by value makes repeated searches cheaper.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"Number of earlier values."},example:`earlier = [6, 4]
value = 5
target = 9
Output = 1`}],t=[{args:[[6,4],5,9],want:1},{args:[[4],3,9],want:-1}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
