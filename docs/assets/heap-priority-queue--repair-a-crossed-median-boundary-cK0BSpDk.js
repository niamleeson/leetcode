const e=`After placing a new value in the lower heap, lowerMax is its largest element. upperMin is the upper heap’s smallest element or null when empty. Return the value that must cross from lower to upper to restore ordering, or null if ordering already holds. Size balancing happens later.

**Examples**

\`\`\`text
lowerMax = 8
upperMin = 4
Output = 8
\`\`\`

\`\`\`text
lowerMax = 3
upperMin = 4
Output = null
\`\`\``,n=[{title:"Repair a crossed median boundary",intuition:"Only the new lower-side maximum can cross an order boundary that was valid before one insertion.",approach:"Compare the two touching values before considering heap sizes.",hints:["Which single lower-side value can be out of order after one new insertion?"],code:`function solve(lowerMax, upperMin) {
    if (upperMin !== null && lowerMax > upperMin) return lowerMax;
    return null;
}`,pythonCode:`def solve(lowerMax, upperMin):
    if upperMin is not None and lowerMax > upperMin:
        return lowerMax
    return None`,englishPseudocode:{javascript:`FUNCTION repair a crossed median boundary
    If the upper half exists and the lower maximum exceeds its minimum:
        Return the lower maximum as the value to transfer
    Otherwise return no transfer`,python:`FUNCTION repair a crossed median boundary
    If the upper half exists and the lower maximum exceeds its minimum:
        Return the lower maximum as the value to transfer
    Otherwise return no transfer`},walkthrough:`1. The ordered halves were [1,3] and [4,6]. Tentatively insert 8 below, so lowerMax is 8 and upperMin is 4.
2. This puts 8 on the wrong side of 4. Move the greatest lower value across.
3. Return 8. The earlier size-balancing rule can now run.`,pythonWalkthrough:`1. The ordered halves were [1,3] and [4,6]. Tentatively insert 8 below, so lowerMax is 8 and upperMin is 4.
2. This puts 8 on the wrong side of 4. Move the greatest lower value across.
3. Return 8. The earlier size-balancing rule can now run.`,explanation:"Choosing the median requires both ordered halves and balanced sizes. Legal sizes alone do not fix an inverted boundary.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`lowerMax = 8
upperMin = 4
Output = 8`}],r=[{args:[8,4],want:8},{args:[3,4],want:null},{args:[2,null],want:null}],a={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,a as default,e as descriptionMarkdown,n as solutions};
