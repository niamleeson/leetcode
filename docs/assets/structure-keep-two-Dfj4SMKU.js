const e=`A sensor has kept its two largest readings, supplied as small and large in ascending order. A new reading arrives. Return the two largest readings in ascending order. Equal readings count separately.

**Examples**

\`\`\`text
small = 3
large = 8
reading = 6
Output = [6, 8]
\`\`\`

\`\`\`text
small = 3
large = 8
reading = 10
Output = [8, 10]
\`\`\``,n=[{title:"Keep the two largest readings so far",intuition:"The smaller winner is the threshold for admission. Only an admitted reading has to be placed in order.",hints:["If the new reading is bigger than both winners, which old winner remains?"],approach:"Compare the newcomer with the smaller winner first, then the larger one if it qualifies.",explanation:"A bounded min-heap generalizes this gate-and-repair decision to k winners.",code:`function solve(small, large, reading) {
    if (reading <= small) return [small, large];
    if (reading <= large) return [reading, large];
    return [large, reading];
}`,pythonCode:`def solve(small, large, reading):
    if reading <= small:
        return [small, large]
    if reading <= large:
        return [reading, large]
    return [large, reading]`,englishPseudocode:{javascript:`FUNCTION keep the two largest readings so far
    Keep both winners if the newcomer cannot improve the smaller one.
    If the newcomer fits below the larger winner:
        Replace only the smaller winner.
    Otherwise keep the old larger winner followed by the newcomer.`,python:`FUNCTION keep the two largest readings so far
    Keep both winners if the newcomer cannot improve the smaller one.
    If the newcomer fits below the larger winner:
        Replace only the smaller winner.
    Otherwise keep the old larger winner followed by the newcomer.`},walkthrough:`The winners are 3 and 8.
Reading 6 beats 3, so it enters the list.
It fits below 8. Return [6, 8].`,pythonWalkthrough:`The winners are 3 and 8.
Reading 6 beats 3, so it enters the list.
It fits below 8. Return [6, 8].`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`small = 3
large = 8
reading = 6
Output = [6, 8]`}],r=[{args:[3,8,6],want:[6,8]},{args:[3,8,10],want:[8,10]},{args:[3,8,1],want:[3,8]},{args:[3,8,8],want:[8,8]}],a={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,a as default,e as descriptionMarkdown,n as solutions};
