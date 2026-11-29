const e="Each entry is the number of independent options for one decision in a lunch order, between 0 and 8. There are at most eight decisions. Return the number of possible complete orders. An empty order has one possible form.\n\n**Examples**\n\n```text\nchoices = [2, 3, 2]\nOutput = 12\n```\n\n```text\nchoices = []\nOutput = 1\n```",n=[{title:"Count the costs of several choices",intuition:"Every existing partial order can be extended in as many ways as the next decision allows.",approach:"Start with one empty order and multiply the running count by each decision’s option count.",hints:["Why does the first decision start with one partial order?"],code:`function solve(choices) {
    let ways = 1;
    for (const options of choices) {
        ways *= options;
    }
    return ways;
}`,pythonCode:`def solve(choices):
    ways = 1
    for options in choices:
        ways *= options
    return ways`,englishPseudocode:{javascript:`FUNCTION count the costs of several choices
    Begin with the one empty order
    For each decision:
        Extend every existing order with each available option
    Return the number of completed orders`,python:`FUNCTION count the costs of several choices
    Begin with the one empty order
    For each decision:
        Extend every existing order with each available option
    Return the number of completed orders`},walkthrough:`For [2, 3, 2], begin with 1 empty order.
The first decision makes 2 partial orders. The next gives 6.
The final two options for each give 12. Return 12.`,pythonWalkthrough:`For [2, 3, 2], begin with 1 empty order.
The first decision makes 2 partial orders. The next gives 6.
The final two options for each give 12. Return 12.`,explanation:"An empty decision list leaves the single empty order. A decision with zero options eliminates every partial order.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of decisions"},example:`choices = [2, 3, 2]
Output = 12`}],o=[{args:[[2,3,2]],want:12},{args:[[]],want:1},{args:[[2,0,3]],want:0}],t={descriptionMarkdown:e,solutions:n,cases:o};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
