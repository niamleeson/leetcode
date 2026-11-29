const e=`A customer needs 15 in change. Return the largest number of five-dollar bills you can keep after using only fives and tens, or −1 if change is impossible.

**Examples**

\`\`\`text
fives = 3
tens = 1
Output = 2
\`\`\`

\`\`\`text
fives = 3
tens = 0
Output = 0
\`\`\`

\`\`\`text
fives = 1
tens = 0
Output = -1
\`\`\``,n=[{title:"Choose change for a twenty",intuition:"A ten and a five leave more small bills for later customers.",approach:"If a ten and a five are available, use one of each and return the remaining fives. Otherwise report failure.",hints:["List the two ways to make 15."],code:`function solve(fives, tens) {
    if (tens > 0 && fives > 0) return fives - 1;
    if (fives >= 3) return fives - 3;
    return -1;
}`,pythonCode:`def solve(fives, tens):
    if tens > 0 and fives > 0:
        return fives - 1
    if fives >= 3:
        return fives - 3
    return -1`,englishPseudocode:{javascript:`FUNCTION Choose change for a twenty
    If a ten and a five are available, use one of each and return the remaining fives.
    If three fives are available, use them and return the remaining fives.
    Otherwise report failure.`,python:`FUNCTION Choose change for a twenty
    If a ten and a five are available, use one of each and return the remaining fives.
    If three fives are available, use them and return the remaining fives.
    Otherwise report failure.`},walkthrough:`With three fives and one ten, either change works.
Give the ten and one five. Two fives remain.`,pythonWalkthrough:`With three fives and one ten, either change works.
Give the ten and one five. Two fives remain.`,explanation:"Exchanging three fives for a ten and a five preserves two bills that could serve customers paying ten.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`fives = 3
tens = 1
Output = 2`}],t=[{args:[3,1],want:2},{args:[3,0],want:0},{args:[1,0],want:-1}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
