const e=`Starting from an eight-bit mask, toggle all the switches in badge twice. Return the mask after the first and second toggles. Both integers are from 0 to 255.

**Examples**

\`\`\`text
mask = 5
badge = 3
Output = [6, 5]
\`\`\`

\`\`\`text
mask = 0
badge = 0
Output = [0, 0]
\`\`\``,t=[{title:"Undo two matching badge toggles",intuition:"A second toggle of the same set reverses every change in the first toggle.",hints:["Which bits could still differ from the starting mask after both passes?"],approach:"Apply the same exclusive-or operation to its own result.",code:`function solve(mask, badge) {
    const once = mask ^ badge;
    return [once, once ^ badge];
}`,pythonCode:`def solve(mask, badge):
    once = mask ^ badge
    return [once, once ^ badge]`,walkthrough:`Start with 5 (101) and badge 3 (011). The first toggle gives 6 (110).
Toggling 011 again gives 5 (101). Return [6, 5].`,pythonWalkthrough:`Start with 5 (101) and badge 3 (011). The first toggle gives 6 (110).
Toggling 011 again gives 5 (101). Return [6, 5].`,explanation:"Equal badge masks cancel even when their matching occurrences are separated by other badges.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION undo two matching badge toggles
    Flip the switches selected by the badge and record the resulting mask
    Flip the same switches again
    Return both recorded states`,python:`FUNCTION undo two matching badge toggles
    Flip the switches selected by the badge and record the resulting mask
    Flip the same switches again
    Return both recorded states`},example:`mask = 5
badge = 3
Output = [6, 5]`}],n=[{args:[5,3],want:[6,5]},{args:[0,0],want:[0,0]},{args:[255,255],want:[0,255]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
