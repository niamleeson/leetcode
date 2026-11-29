const t=`A positive integer has been split into left and right. The best product obtainable by further splitting right is given as splitProduct, with zero meaning no split is possible. Return the best product if left stays whole.

**Examples**

\`\`\`text
left = 2
right = 5
splitProduct = 6
Output = 12
\`\`\`

\`\`\`text
left = 2
right = 3
splitProduct = 2
Output = 6
\`\`\``,e=[{title:"Keep or split a factor",intuition:"After the mandatory first split, splitting a remaining piece is optional.",approach:"Compare the whole right piece with the best product from splitting it. Combine the better right choice with the fixed left factor.",hints:["A further split can reduce a product."],code:`function solve(left, right, splitProduct) {
    return left * Math.max(right, splitProduct);
}`,pythonCode:`def solve(left, right, splitProduct):
    return left * max(right, splitProduct)`,englishPseudocode:{javascript:`FUNCTION Keep or split a factor
    Compare the whole right piece with the best product from splitting it.
    Combine the better right choice with the fixed left factor.`,python:`FUNCTION Keep or split a factor
    Compare the whole right piece with the best product from splitting it.
    Combine the better right choice with the fixed left factor.`},walkthrough:`For 2 and 5, splitting 5 into 2 and 3 gives 6.
Keep the left 2 and choose 6 on the right for a product of 12.`,pythonWalkthrough:`For 2 and 5, splitting 5 into 2 and 3 gives 6.
Keep the left 2 and choose 6 on the right for a product of 12.`,explanation:"Trying each first left part covers every valid partition while keeping the original integer split into at least two pieces.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`left = 2
right = 5
splitProduct = 6
Output = 12`}],i=[{args:[2,5,6],want:12},{args:[2,3,2],want:6}],o={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,o as default,t as descriptionMarkdown,e as solutions};
