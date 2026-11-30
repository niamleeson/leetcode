const t=`At a fixed right endpoint, a, b and c are the latest positions of the three required letters. An unseen letter has index -1. Count starts that include all three.

**Examples**

\`\`\`text
a = 4
b = 1
c = 3
Output = 2
\`\`\`

\`\`\`text
a = 0
b = 2
c = -1
Output = 0
\`\`\``,e=[{title:"Intersect three sets of valid starts",intuition:"Each letter limits how far right the start can go. Satisfying all three limits requires the smallest of them.",approach:"Take the smallest of the three last positions. Count starts from zero through that limiting position.",hints:["Which required letter is lost first when the start moves right?"],code:`function solve(a, b, c) {
    return Math.min(a, b, c) + 1;
}`,pythonCode:`def solve(a, b, c):
    return min(a, b, c) + 1`,englishPseudocode:{javascript:`FUNCTION intersect three sets of valid starts
    Find the earliest among the three latest occurrences
    Count all starts from zero through that position`,python:`FUNCTION intersect three sets of valid starts
    Find the earliest among the three latest occurrences
    Count all starts from zero through that position`},explanation:"Later starts exclude at least one required letter. If any letter is missing, its minus-one marker makes the intersection empty.",walkthrough:"For positions 4,1,3, starting at 0 or 1 includes all three letters. Starting at 2 misses the letter at 1. Return 2.",pythonWalkthrough:"For positions 4,1,3, starting at 0 or 1 includes all three letters. Starting at 2 misses the letter at 1. Return 2.",example:`a = 4
b = 1
c = 3
Output = 2`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],s=[{args:[4,1,3],want:2},{args:[0,2,-1],want:0},{args:[0,1,2],want:1}],n={descriptionMarkdown:t,solutions:e,cases:s};export{s as cases,n as default,t as descriptionMarkdown,e as solutions};
