const t=`Given the two faces of the first domino, return all distinct values a uniform row could possibly have. Preserve top-first order.

**Examples**

\`\`\`text
top = 4
bottom = 2
Output = [4, 2]
\`\`\`

\`\`\`text
top = 3
bottom = 3
Output = [3]
\`\`\``,e=[{title:"List the only possible uniform values",intuition:"The first domino must contribute one of its two faces to any uniform row. Other dominoes can rule out a candidate but cannot introduce a third one.",approach:"Read the first domino’s two faces and keep each distinct value once.",hints:["Could a value absent from the first domino ever cover the entire row?"],code:`function solve(top, bottom) {
    if (top === bottom) return [top];
    return [top, bottom];
}`,pythonCode:`def solve(top, bottom):
    if top == bottom:
        return [top]
    return [top, bottom]`,englishPseudocode:{javascript:`FUNCTION list the only possible uniform values
    Consider the value already on top
    If the bottom is different, include it as the second possibility
    Return the possible targets`,python:`FUNCTION list the only possible uniform values
    Consider the value already on top
    If the bottom is different, include it as the second possibility
    Return the possible targets`},explanation:"This produces a short candidate list. Testing the remaining dominoes determines whether either candidate can actually fill a row.",walkthrough:"If the first tile is 4 above 2, it can show either 4 or 2. Test only [4,2].",pythonWalkthrough:"If the first tile is 4 above 2, it can show either 4 or 2. Test only [4,2].",example:`top = 4
bottom = 2
Output = [4, 2]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],o=[{args:[4,2],want:[4,2]},{args:[3,3],want:[3]}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
