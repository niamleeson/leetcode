const e='Every badge inherits the label member from a shared badge type. If override is a string, set that badge’s own label to it. If override is null, leave the badge alone. Return the visible label.\n\n**Examples**\n\n```text\noverride = null\nOutput = "member"\n```\n\n```text\noverride = "guest"\nOutput = "guest"\n```',a=[{title:"Read an inherited label",intuition:"Property lookup checks the badge itself before following its shared prototype or class.",approach:"Define the shared label, create a badge and optionally set an instance label, then read it.",hints:["Does an empty string count as an explicitly supplied label?"],code:`function solve(override) {
    const badgeType = { label: 'member' };
    const badge = Object.create(badgeType);
    if (override !== null) badge.label = override;
    return badge.label;
}`,pythonCode:`def solve(override):
    class Badge:
        label = 'member'
    badge = Badge()
    if override is not None:
        badge.label = override
    return badge.label`,englishPseudocode:{javascript:`FUNCTION read an inherited label
    Give the shared badge type the label member
    Create a badge with that type
    If an override was supplied, give this badge its own label
    Read the first label found on the badge or its shared type`,python:`FUNCTION read an inherited label
    Give the shared badge type the label member
    Create a badge with that type
    If an override was supplied, give this badge its own label
    Read the first label found on the badge or its shared type`},walkthrough:`1. With override null, the badge has no label of its own.
2. Lookup reaches the shared type and reads 'member'.
3. Return 'member'.`,pythonWalkthrough:`1. With override null, the badge has no label of its own.
2. Lookup reaches the shared type and reads 'member'.
3. Return 'member'.`,explanation:"An own value shadows the shared default. JavaScript uses its prototype chain; Python uses instance and class lookup.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`override = null
Output = "member"`}],t=[{args:[null],want:"member"},{args:["guest"],want:"guest"},{args:[""],want:""}],n={descriptionMarkdown:e,solutions:a,cases:t};export{t as cases,n as default,e as descriptionMarkdown,a as solutions};
