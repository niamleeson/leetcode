const e=`Given a list of keys in the range zero through limit, build a boolean membership table for that range and return it.

**Examples**

\`\`\`text
keys = [2, 0, 2]
limit = 3
Output = [true, false, true, false]
\`\`\`

\`\`\`text
keys = []
limit = 0
Output = [false]
\`\`\``,t=[{title:"Mark one integer as present",intuition:"For a small integer universe, each possible key can have its own labeled slot.",approach:"Give every possible key an empty marker. Return all the markers.",hints:["Include a slot for the upper limit itself."],code:`function solve(keys, limit) {
    const present = Array(limit + 1).fill(false);
    for (const key of keys) {
        present[key] = true;
    }
    return present;
}`,pythonCode:`def solve(keys, limit):
    present = [False] * (limit + 1)
    for key in keys:
        present[key] = True
    return present`,englishPseudocode:{javascript:`FUNCTION mark one integer as present
    Give every possible key an empty marker
    For each listed key:
        Mark its slot present
    Return all the markers`,python:`FUNCTION mark one integer as present
    Give every possible key an empty marker
    For each listed key:
        Mark its slot present
    Return all the markers`},walkthrough:`For limit 3 begin [false, false, false, false].
Key 2 sets slot 2; key 0 sets slot 0.
The second 2 leaves slot 2 true. Return [true, false, true, false].`,pythonWalkthrough:`For limit 3 begin [false, false, false, false].
Key 2 sets slot 2; key 0 sets slot 0.
The second 2 leaves slot 2 true. Return [true, false, true, false].`,explanation:"Repeated insertions set the same marker. One lookup by key reveals whether any insertion occurred.",timeComplexity:"O(N + U)",spaceComplexity:"O(U)",variables:{N:"Number of input keys.",U:"Number of possible keys, including zero."},example:`keys = [2, 0, 2]
limit = 3
Output = [true, false, true, false]`}],s=[{args:[[2,0,2],3],want:[!0,!1,!0,!1]},{args:[[],0],want:[!1]}],n={descriptionMarkdown:e,solutions:t,cases:s};export{s as cases,n as default,e as descriptionMarkdown,t as solutions};
