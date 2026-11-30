const e=`Build a set from prior readings. Return whether it contains the incoming reading. Readings can be negative and have no small upper bound.

**Examples**

\`\`\`text
prior = [-7, 100000]
incoming = -7
Output = true
\`\`\`

\`\`\`text
prior = [-7, 100000]
incoming = 7
Output = false
\`\`\``,n=[{title:"Ask a set about one value",intuition:"A table slot was convenient for small badge numbers. Here you can use the value itself as a set key, including when it is negative.",hints:["Which entry would a giant boolean array need for the value one billion?"],approach:"Store prior readings as set members and ask a single membership question.",code:`function solve(prior, incoming) {
    const seen = new Set(prior);
    return seen.has(incoming);
}`,pythonCode:`def solve(prior, incoming):
    seen = set(prior)
    return incoming in seen`,englishPseudocode:{javascript:`FUNCTION check earlier readings
    Remember the distinct earlier readings in a set
    Return whether the incoming reading is present`,python:`FUNCTION check earlier readings
    Remember the distinct earlier readings in a set
    Return whether the incoming reading is present`},walkthrough:"Insert −7 and 100000 into the set. Ask about −7: it is a member. Return true. The numerical distance between the two readings changes nothing about which keys are present.",pythonWalkthrough:"Insert −7 and 100000 into the set. Ask about −7: it is a member. Return true. The numerical distance between the two readings changes nothing about which keys are present.",explanation:"Building the set visits each earlier reading; membership is expected constant time. The set holds at most one entry per distinct reading.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of earlier readings"},example:`prior = [-7, 100000]
incoming = -7
Output = true`}],t=[{args:[[-7,1e5],-7],want:!0},{args:[[-7,1e5],7],want:!1},{args:[[],0],want:!1}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
