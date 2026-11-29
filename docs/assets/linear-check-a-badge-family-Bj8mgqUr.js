const e=`A base Badge has a child type Gold. Construct the requested kind, either badge or gold, then check whether it belongs to the wanted family, also badge or gold.

**Examples**

\`\`\`text
kind = "gold"
wanted = "badge"
Output = true
\`\`\`

\`\`\`text
kind = "badge"
wanted = "gold"
Output = false
\`\`\``,t=[{title:"Check a badge family",intuition:"A child instance belongs both to its immediate class and to the classes it inherits from.",approach:"Construct the requested instance and ask whether its inheritance chain contains the wanted type.",hints:["What result should a gold badge give when asked about the base badge family?"],code:`function solve(kind, wanted) {
    class Badge {}
    class Gold extends Badge {}
    const badge = kind === 'gold' ? new Gold() : new Badge();
    const family = wanted === 'gold' ? Gold : Badge;
    return badge instanceof family;
}`,pythonCode:`def solve(kind, wanted):
    class Badge:
        pass
    class Gold(Badge):
        pass
    badge = Gold() if kind == 'gold' else Badge()
    family = Gold if wanted == 'gold' else Badge
    return isinstance(badge, family)`,englishPseudocode:{javascript:`FUNCTION check a badge family
    Define a badge and a gold subtype
    Create the requested kind of badge
    Select the requested family
    Report whether the instance belongs to that family through inheritance`,python:`FUNCTION check a badge family
    Define a badge and a gold subtype
    Create the requested kind of badge
    Select the requested family
    Report whether the instance belongs to that family through inheritance`},walkthrough:`1. A gold badge is created.
2. Checking for the badge family first encounters Gold, then its parent Badge.
3. The parent matches, so return true.`,pythonWalkthrough:`1. A gold badge is created.
2. Checking for the badge family first encounters Gold, then its parent Badge.
3. The parent matches, so return true.`,explanation:"JavaScript checks the instance’s prototype chain. Python checks the corresponding class hierarchy.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`kind = "gold"
wanted = "badge"
Output = true`}],a=[{args:["gold","badge"],want:!0},{args:["badge","gold"],want:!1},{args:["gold","gold"],want:!0}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
