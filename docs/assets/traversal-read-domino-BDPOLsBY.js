const t=`tops and bottoms describe matching positions in two rows. Return the two faces of the domino at i.

**Examples**

\`\`\`text
tops = [2, 6]
bottoms = [5, 3]
i = 1
Output = [6, 3]
\`\`\`

\`\`\`text
tops = [1]
bottoms = [2]
i = 0
Output = [1, 2]
\`\`\``,e=[{title:"Read the two faces of one domino",intuition:"A single index identifies the same physical domino in both rows.",approach:"Read both arrays at index i and return the top value followed by the bottom value.",hints:["Do the two faces use different indices?"],code:`function solve(tops, bottoms, i) {
    return [tops[i], bottoms[i]];
}`,pythonCode:`def solve(tops, bottoms, i):
    return [tops[i], bottoms[i]]`,englishPseudocode:{javascript:`FUNCTION read the two faces of one domino
    Read the top at the chosen index
    Read the bottom at the same index
    Return the two faces together`,python:`FUNCTION read the two faces of one domino
    Read the top at the chosen index
    Read the bottom at the same index
    Return the two faces together`},explanation:"Moving between arrays at the same index selects the other face. Changing the index selects a different tile.",walkthrough:"For tops=[2,6], bottoms=[5,3], index 1 selects 6 above and 3 below. Return [6,3].",pythonWalkthrough:"For tops=[2,6], bottoms=[5,3], index 1 selects 6 above and 3 below. Return [6,3].",example:`tops = [2, 6]
bottoms = [5, 3]
i = 1
Output = [6, 3]`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],o=[{args:[[2,6],[5,3],1],want:[6,3]},{args:[[1],[2],0],want:[1,2]}],n={descriptionMarkdown:t,solutions:e,cases:o};export{o as cases,n as default,t as descriptionMarkdown,e as solutions};
