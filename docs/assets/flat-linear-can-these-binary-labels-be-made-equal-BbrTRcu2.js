const e=`Two nonempty equal-length strings contain only 0 and 1. In one operation choose two distinct positions. Their first bit becomes the OR of their old bits and their second becomes the XOR. Return whether some sequence transforms source into target, allowing zero operations.

**Examples**

\`\`\`text
source = "10"
target = "01"
Output = true
\`\`\`

\`\`\`text
source = "00"
target = "01"
Output = false
\`\`\``,t=[{args:["10","01"],want:!0},{args:["00","01"],want:!1}],n=[{title:"Can these binary labels be made equal",intuition:"Only the presence of at least one light matters: all-dark stays all-dark, and any lit row can keep one chosen target light on while fixing its other bits.",approach:"Check whether the source contains any lit bit. Check whether the target contains any lit bit. Return whether the two answers agree.",hints:["Do the rows need to start with a light in the same position?"],code:`function solve(source, target) {
    const hasSourceLight = source.includes("1");
    const hasTargetLight = target.includes("1");
    return hasSourceLight === hasTargetLight;
}`,pythonCode:`def solve(source, target):
    has_source_light = "1" in source
    has_target_light = "1" in target
    return has_source_light == has_target_light`,englishPseudocode:{javascript:`FUNCTION can these binary labels be made equal
    Check whether the source contains any lit bit
    Check whether the target contains any lit bit
    Return whether the two answers agree`,python:`FUNCTION can these binary labels be made equal
    Check whether the source contains any lit bit
    Check whether the target contains any lit bit
    Return whether the two answers agree`},walkthrough:`1. For source 10 and target 01, both rows contain a light. The two positions differ, but a light may move by using a helper.
2. Use (0,1) to get 11, then (1,0) to get 01. The existence check returns true.
3. For 00 and 01 the first light could never appear, so the check returns false.`,pythonWalkthrough:`1. For source 10 and target 01, both rows contain a light. The two positions differ, but a light may move by using a helper.
2. Use (0,1) to get 11, then (1,0) to get 01. The existence check returns true.
3. For 00 and 01 the first light could never appear, so the check returns false.`,explanation:"The pair-update truth table proves necessity; the permanent-helper construction in the preceding exercise proves sufficiency. For one switch the same test permits exactly the identical target.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of bits in either string"},example:`source = "10"
target = "01"
Output = true`}],a={descriptionMarkdown:e,cases:t,solutions:n};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
