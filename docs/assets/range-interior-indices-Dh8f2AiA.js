const t="For a row of length n, list the zero-based indices that have a neighbor on both sides. Assume n ≥ 1.\n\n**Examples**\n\n```text\nn = 4\nOutput = [1, 2]\n```\n\n```text\nn = 2\nOutput = []\n```",n=[{title:"Which slots have two neighbors?",intuition:"The first slot has no left neighbor and the last slot has no right neighbor.",hints:["For n = 4, what happens if you try to read one position to the right of index 3?"],approach:"Begin at the second slot. Stop before the last slot.",code:`function solve(n) {
    const slots = [];
    for (let i = 1; i < n - 1; i++) {
        slots.push(i);
    }
    return slots;
}`,pythonCode:`def solve(n):
    slots = []
    for i in range(1, n - 1):
        slots.append(i)
    return slots`,englishPseudocode:{javascript:`FUNCTION list slots with both neighbors
    Start an empty list
    Visit the slots strictly between the two endpoints
        Record each visited position
    Return the list`,python:`FUNCTION list slots with both neighbors
    Start an empty list
    Visit the slots strictly between the two endpoints
        Record each visited position
    Return the list`},walkthrough:"A four-entry row has slots 0, 1, 2, 3. Exclude 0 because nothing is on its left. Keep 1 and 2. Exclude 3 because nothing is on its right. Return [1, 2].",pythonWalkthrough:"A four-entry row has slots 0, 1, 2, 3. Exclude 0 because nothing is on its left. Keep 1 and 2. Exclude 3 because nothing is on its right. Return [1, 2].",explanation:"Every returned position has both neighbor indices in bounds. A row shorter than three has no such position.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"length of the row"},example:`n = 4
Output = [1, 2]`}],e=[{args:[4],want:[1,2]},{args:[2],want:[]},{args:[1],want:[]},{args:[3],want:[1]}],s={descriptionMarkdown:t,solutions:n,cases:e};export{e as cases,s as default,t as descriptionMarkdown,n as solutions};
