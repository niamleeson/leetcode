const e=`An array of Boolean flags records which nonnegative badge IDs have been seen. Given a valid badge ID, return whether it has been seen.

**Examples**

\`\`\`text
present = [false, true, false]
badge = 1
Output = true
\`\`\`

\`\`\`text
present = [false]
badge = 0
Output = false
\`\`\``,a=[{args:[[!1,!0,!1],1],want:!0},{args:[[!1],0],want:!1}],t=[{title:"Read one badge from a membership table",intuition:"A badge serves directly as the address of its flag.",approach:"Read the flag stored at the requested badge ID. Return whether that flag marks the badge present.",hints:["What does a false flag tell you?"],code:`function solve(present, badge) {
    return present[badge];
}`,pythonCode:`def solve(present, badge):
    return present[badge]`,englishPseudocode:{javascript:`FUNCTION read one badge from a membership table
    Read the flag stored at the requested badge ID
    Return whether that flag marks the badge present`,python:`FUNCTION read one badge from a membership table
    Read the flag stored at the requested badge ID
    Return whether that flag marks the badge present`},walkthrough:`1. For flags [false,true,false] read badge 1.
2. Its flag is true, so that badge is present.`,pythonWalkthrough:`1. For flags [false,true,false] read badge 1.
2. Its flag is true, so that badge is present.`,explanation:"A flag belongs to one fixed ID. Neighboring flags describe other badges.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`present = [false, true, false]
badge = 1
Output = true`}],s={descriptionMarkdown:e,cases:a,solutions:t};export{a as cases,s as default,e as descriptionMarkdown,t as solutions};
