const e="The leading bit is 1 and must become 0. You can raise a 0 to 1 individually or turn an adjacent pair 11 into 00. Given its neighbor bit (0 or 1), return [minimum operations to clear the leading bit, resulting neighbor bit].\n\n**Examples**\n\n```text\nneighbor = 1\nOutput = [1, 0]\n```\n\n```text\nneighbor = 0\nOutput = [2, 0]\n```",n=[{title:"Prepare the neighbor for a required pair flip",intuition:"A leading one can only be lowered by the pair move. The neighbor may need one preparation step.",hints:["When can the pair operation happen immediately?"],approach:"If necessary raise the neighbor, then turn the pair off together.",explanation:"The mutated neighbor must be carried into the next decision.",code:`function solve(neighbor) {
    if (neighbor === 1) return [1, 0];
    return [2, 0];
}`,pythonCode:`def solve(neighbor):
    if neighbor == 1:
        return [1, 0]
    return [2, 0]`,englishPseudocode:{javascript:`FUNCTION prepare the neighbor for a required pair flip
    If both bits already form the required pair:
        Count just the clearing operation and report that the neighbor is now zero.
    Otherwise count raising the neighbor and then clearing the pair.
    Return the operation count and the new neighbor state.`,python:`FUNCTION prepare the neighbor for a required pair flip
    If both bits already form the required pair:
        Count just the clearing operation and report that the neighbor is now zero.
    Otherwise count raising the neighbor and then clearing the pair.
    Return the operation count and the new neighbor state.`},walkthrough:`Neighbor 1 makes the pair 11.
Clear both bits in one operation. Return [1, 0].`,pythonWalkthrough:`Neighbor 1 makes the pair 11.
Clear both bits in one operation. Return [1, 0].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`neighbor = 1
Output = [1, 0]`}],t=[{args:[1],want:[1,0]},{args:[0],want:[2,0]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
