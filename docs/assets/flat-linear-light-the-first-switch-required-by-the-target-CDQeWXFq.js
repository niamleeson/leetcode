const t=`The two equal-length rows each have at least one lit switch. Find the first lit position in the target. If it is already on in bits, return an empty list. Otherwise return one ordered [helper, position] update that turns it on while preserving all other bits. Prefer the earliest possible helper.

**Examples**

\`\`\`text
bits = [1, 0, 0]
target = [0, 0, 1]
Output = [0, 2]
\`\`\`

\`\`\`text
bits = [0, 1]
target = [0, 1]
Output = []
\`\`\``,e=[{args:[[1,0,0],[0,0,1]],want:[0,2]},{args:[[0,1],[0,1]],want:[]}],i=[{title:"Light the first switch required by the target",intuition:"A lit starting switch can turn on a switch that the target will keep. Once that target switch is lit, it can serve as the permanent helper for later changes.",approach:"Locate the first position the target keeps lit. If that position is already lit, no update is needed. Otherwise locate the first lit switch in the source. Use it as helper to turn the required position on.",hints:["What if the source and target share no lit positions?"],code:`function solve(bits, target) {
    const anchor = target.indexOf(1);
    if (bits[anchor] === 1) return [];
    const helper = bits.indexOf(1);
    return [helper, anchor];
}`,pythonCode:`def solve(bits, target):
    anchor = target.index(1)
    if bits[anchor] == 1:
        return []
    helper = bits.index(1)
    return [helper, anchor]`,englishPseudocode:{javascript:`FUNCTION light the first switch required by the target
    Locate the first position the target keeps lit
    If that position is already lit, no update is needed
    Otherwise locate the first lit switch in the source
    Use it as helper to turn the required position on`,python:`FUNCTION light the first switch required by the target
    Locate the first position the target keeps lit
    If that position is already lit, no update is needed
    Otherwise locate the first lit switch in the source
    Use it as helper to turn the required position on`},walkthrough:`1. Move toward target [0,0,1] starting from [1,0,0]. Target position 2 must end lit, but starts dark.
2. Position 0 is lit. Pair (0,2) turns old 10 into 11, keeping position 0 lit.
3. Return [0,2]. Position 2 can now help with every remaining difference.`,pythonWalkthrough:`1. Move toward target [0,0,1] starting from [1,0,0]. Target position 2 must end lit, but starts dark.
2. Position 0 is lit. Pair (0,2) turns old 10 into 11, keeping position 0 lit.
3. Return [0,2]. Position 2 can now help with every remaining difference.`,explanation:"When the target anchor is dark, the source’s lit helper is necessarily a different position. When the anchor is already lit, it needs no preparation.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of switches"},example:`bits = [1, 0, 0]
target = [0, 0, 1]
Output = [0, 2]`}],n={descriptionMarkdown:t,cases:e,solutions:i};export{e as cases,n as default,t as descriptionMarkdown,i as solutions};
