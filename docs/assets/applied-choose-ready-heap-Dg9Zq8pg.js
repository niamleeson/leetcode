const e=`Eligible projects have already been placed in a max-heap of nonnegative profits. The heap is given as an array whose first element is the largest. Return your capital after choosing one project, or the same capital when none is eligible.

**Examples**

\`\`\`text
profits = [7, 3, 5]
capital = 4
Output = 11
\`\`\`

\`\`\`text
profits = []
capital = 5
Output = 5
\`\`\``,t=[{title:"Take the best project already in the heap",intuition:"Filtering for eligibility happened before the heap was built. Its root now gives the best legal gain.",approach:"If no project is eligible, keep the current capital. Otherwise add the largest eligible profit at the heap root. Return the resulting capital.",hints:["Keep the original capital when the heap is empty."],code:`function solve(profits, capital) {
    if (profits.length === 0) return capital;
    return capital + profits[0];
}`,pythonCode:`def solve(profits, capital):
    if not profits:
        return capital
    return capital + profits[0]`,englishPseudocode:{javascript:`FUNCTION Take the best project already in the heap with profits, capital
    If no project is eligible, keep the current capital.
    Otherwise add the largest eligible profit at the heap root.
    Return the resulting capital.`,python:`FUNCTION Take the best project already in the heap with profits, capital
    If no project is eligible, keep the current capital.
    Otherwise add the largest eligible profit at the heap root.
    Return the resulting capital.`},walkthrough:`1. All three heap entries are affordable.
2. The first element is the maximum profit, 7.
3. Add 7 to the starting capital of 4. Return 11.`,pythonWalkthrough:`1. All three heap entries are affordable.
2. The first element is the maximum profit, 7.
3. Add 7 to the starting capital of 4. Return 11.`,explanation:"A priority queue exposes the best eligible choice at the root. Affordability and profit are two different orderings.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`profits = [7, 3, 5]
capital = 4
Output = 11`}],a=[{args:[[7,3,5],4],want:11},{args:[[],5],want:5},{args:[[0],2],want:2}],i={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,i as default,e as descriptionMarkdown,t as solutions};
