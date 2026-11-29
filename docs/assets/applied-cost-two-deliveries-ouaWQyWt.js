const e=`Two customers each need one parcel. Separate delivery costs are a and b. One joint delivery costs joint and serves both customers. All prices are nonnegative. Return the cheapest complete plan.

**Examples**

\`\`\`text
a = 4
b = 7
joint = 9
Output = 9
\`\`\`

\`\`\`text
a = 2
b = 3
joint = 8
Output = 5
\`\`\``,t=[{title:"Compare separate deliveries with a joint delivery",intuition:"Only two complete choices exist. Price the full set of deliveries for each choice before deciding.",approach:"Add the two fees for the separate plan. Compare that total with the fee for the joint plan. Return the lower total.",hints:["The comparison must include both individual prices on the separate side."],code:`function solve(a, b, joint) {
    const separate = a + b;
    return Math.min(separate, joint);
}`,pythonCode:`def solve(a, b, joint):
    separate = a + b
    return min(separate, joint)`,englishPseudocode:{javascript:`FUNCTION Compare separate deliveries with a joint delivery with a, b, joint
    Add the two fees for the separate plan.
    Compare that total with the fee for the joint plan.
    Return the lower total.`,python:`FUNCTION Compare separate deliveries with a joint delivery with a, b, joint
    Add the two fees for the separate plan.
    Compare that total with the fee for the joint plan.
    Return the lower total.`},walkthrough:`1. Separate delivery costs 4 + 7 = 11.
2. The joint plan costs 9.
3. Choose the lower complete-plan cost, 9.`,pythonWalkthrough:`1. Separate delivery costs 4 + 7 = 11.
2. The joint plan costs 9.
3. Choose the lower complete-plan cost, 9.`,explanation:"Enumerating a short, complete list of possible plans avoids assuming that one locally cheap fee makes the whole plan cheapest.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`a = 4
b = 7
joint = 9
Output = 9`}],a=[{args:[4,7,9],want:9},{args:[2,3,8],want:5},{args:[0,0,0],want:0}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
