const e=`Two candidate positions have scores 4 and 6, and the 6 arrived later. Decide which candidate can win a future comparison before either one expires.

Return the age labels to retain for current and future windows. Both positions are currently eligible.

**Examples**

\`\`\`text
older = 4
newer = 6
Output = ["newer"]
\`\`\`

\`\`\`text
older = 6
newer = 4
Output = ["older", "newer"]
\`\`\`

\`\`\`text
older = 5
newer = 5
Output = ["newer"]
\`\`\``,n=[{title:"Discard a dominated score",intuition:"A newer score that is at least as high is at least as good now and remains eligible longer. A lower newer score may become useful after the old one leaves.",approach:"Compare the two scores while their age order is known. Keep the older candidate only when it currently beats the newer one.",hints:["Which candidate will expire first?"],code:`function solve(older, newer) {
    if (newer >= older) return ["newer"];
    return ["older", "newer"];
}`,pythonCode:`def solve(older, newer):
    if newer >= older:
        return ["newer"]
    return ["older", "newer"]`,englishPseudocode:{javascript:`FUNCTION discard a dominated score
    If the newer score matches or exceeds the older, retain only the newer candidate
    Otherwise preserve both because the older can win now and the newer can outlast it`,python:`FUNCTION discard a dominated score
    If the newer score matches or exceeds the older, retain only the newer candidate
    Otherwise preserve both because the older can win now and the newer can outlast it`},walkthrough:`Older earns 4 and newer earns 6.
Whenever 4 is still legal, 6 is also legal and larger.
Later, 6 will remain after 4 expires.
Return ["newer"].`,pythonWalkthrough:`Older earns 4 and newer earns 6.
Whenever 4 is still legal, 6 is also legal and larger.
Later, 6 will remain after 4 expires.
Return ["newer"].`,explanation:"When the older score is larger it can win immediately. The smaller but newer candidate must still be retained because it may become the best after the older one expires.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`older = 4
newer = 6
Output = ["newer"]`}],r=[{args:[4,6],want:["newer"]},{args:[6,4],want:["older","newer"]},{args:[5,5],want:["newer"]}],t={descriptionMarkdown:e,solutions:n,cases:r};export{r as cases,t as default,e as descriptionMarkdown,n as solutions};
