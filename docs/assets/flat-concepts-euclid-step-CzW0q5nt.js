const e=`Given two positive ribbon lengths with a at least b, return [b, leftover] after cutting as many lengths b as possible from a.

**Examples**

\`\`\`text
a = 30
b = 18
Output = [18, 12]
\`\`\`

\`\`\`text
a = 12
b = 6
Output = [6, 0]
\`\`\``,t=[{title:"Replace a ribbon pair with one smaller pair",intuition:"Any shared measure of a and b must also measure what remains after removing whole pieces of b.",hints:["Which uncut ribbon becomes the first length for the next comparison?"],approach:"Carry the previous shorter length forward. Pair it with the remainder.",code:`function solve(a, b) {
    return [b, a % b];
}`,pythonCode:`def solve(a, b):
    return [b, a % b]`,walkthrough:`With [30, 18], remove one length 18 from 30.
Twelve remains. Keep the pair [18, 12].`,pythonWalkthrough:`With [30, 18], remove one length 18 from 30.
Twelve remains. Keep the pair [18, 12].`,explanation:"A size that measures both new lengths also measures the original length made of whole short pieces and the remainder.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},englishPseudocode:{javascript:`FUNCTION replace a ribbon pair with one smaller pair
    Cut whole copies of the second ribbon from the first
    Return the second length and the leftover as the next pair`,python:`FUNCTION replace a ribbon pair with one smaller pair
    Cut whole copies of the second ribbon from the first
    Return the second length and the leftover as the next pair`},example:`a = 30
b = 18
Output = [18, 12]`}],n=[{args:[30,18],want:[18,12]},{args:[12,6],want:[6,0]},{args:[5,5],want:[5,0]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
