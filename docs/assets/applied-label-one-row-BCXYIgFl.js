const e='Derive a text column for an order. Return "large" for an amount of at least 10, or "small" otherwise. This models a SQL CASE expression.\n\n**Examples**\n\n```text\namount = 10\nOutput = "large"\n```\n\n```text\namount = 4\nOutput = "small"\n```',t=[{title:"Label one order by its size",intuition:"A row can contribute a computed label while remaining in the result.",approach:"If the amount reaches ten, use the large label. Otherwise use the small label.",hints:["The threshold belongs to the large category."],code:`function solve(amount) {
    if (amount >= 10) return "large";
    return "small";
}`,pythonCode:`def solve(amount):
    if amount >= 10:
        return "large"
    return "small"`,englishPseudocode:{javascript:`FUNCTION Label one order by its size with amount
    If the amount reaches ten, use the large label.
    Otherwise use the small label.`,python:`FUNCTION Label one order by its size with amount
    If the amount reaches ten, use the large label.
    Otherwise use the small label.`},walkthrough:`1. The amount 10 reaches the threshold.
2. The derived label is "large".`,pythonWalkthrough:`1. The amount 10 reaches the threshold.
2. The derived label is "large".`,explanation:"CASE maps a condition to a value that can appear as a new column.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`amount = 10
Output = "large"`}],a=[{args:[10],want:"large"},{args:[4],want:"small"},{args:[15],want:"large"}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
