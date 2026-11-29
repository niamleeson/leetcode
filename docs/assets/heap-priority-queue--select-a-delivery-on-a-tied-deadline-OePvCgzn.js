const e="Pending deliveries are [deadline,id] pairs. Choose the earliest deadline. For equal deadlines choose the greater ID. Return the selected ID, or null when nothing is pending.\n\n**Examples**\n\n```text\ndeliveries = [[3, 1], [2, 4], [2, 9]]\nOutput = 9\n```\n\n```text\ndeliveries = []\nOutput = null\n```",n=[{title:"Select a delivery on a tied deadline",intuition:"The deadline is the primary priority. The changed ID rule applies only within a tied deadline.",approach:"Keep the earliest candidate, replacing it on an exact deadline tie when the new ID is greater.",hints:["Which comparison is allowed to look at the ID?"],code:`function solve(deliveries) {
    let best = null;
    for (const job of deliveries) {
        if (best === null || job[0] < best[0] || (job[0] === best[0] && job[1] > best[1])) best = job;
    }
    return best === null ? null : best[1];
}`,pythonCode:`def solve(deliveries):
    if not deliveries:
        return None
    deadline, identifier = min(deliveries, key=lambda job: (job[0], -job[1]))
    return identifier`,englishPseudocode:{javascript:`FUNCTION select a delivery on a tied deadline
    Begin without a selected delivery
    Compare the candidates by earlier deadline first
        Break a tied deadline by favoring the greater ID
    Return the winning ID or no delivery if there was no candidate`,python:`FUNCTION select a delivery on a tied deadline
    Begin without a selected delivery
    Compare the candidates by earlier deadline first
        Break a tied deadline by favoring the greater ID
    Return the winning ID or no delivery if there was no candidate`},walkthrough:`1. Deliveries [[3,1],[2,4],[2,9]]. The second entry beats the first on its earlier deadline.
2. The third shares deadline 2 and beats ID 4 with ID 9.
3. Return 9.`,pythonWalkthrough:`1. Deliveries [[3,1],[2,4],[2,9]]. The second entry beats the first on its earlier deadline.
2. The third shares deadline 2 and beats ID 4 with ID 9.
3. Return 9.`,explanation:"The same ordering can be used for a heap when multiple choices must be made over time.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of pending deliveries"},example:`deliveries = [[3, 1], [2, 4], [2, 9]]
Output = 9`}],i=[{args:[[[3,1],[2,4],[2,9]]],want:9},{args:[[]],want:null}],t={descriptionMarkdown:e,solutions:n,cases:i};export{i as cases,t as default,e as descriptionMarkdown,n as solutions};
