const t=`A known continuation is [2, 1]. Put a one-step move in front of it and return [1, 2, 1].

**Examples**

\`\`\`text
first = 1
continuation = [2, 1]
Output = [1, 2, 1]
\`\`\`

\`\`\`text
first = 2
continuation = []
Output = [2]
\`\`\``,e=[{title:"Attach a first move",intuition:"A completed route has a first move followed by all moves still needed afterward. Their order determines the route.",approach:"Create a new route starting with the first move and copy the continuation behind it.",hints:["Does a first move belong before or after the supplied continuation?"],code:`function solve(first, continuation) {
    return [first, ...continuation];
}`,pythonCode:`def solve(first, continuation):
    return [first] + continuation`,englishPseudocode:{javascript:`FUNCTION attach a first move
    Place the new first move at the front
    Copy the remaining moves after it in their original order
    Return the extended route`,python:`FUNCTION attach a first move
    Place the new first move at the front
    Copy the remaining moves after it in their original order
    Return the extended route`},walkthrough:`Start the new route with 1.
Copy 2 from [2, 1], then copy 1.
Return [1, 2, 1].`,pythonWalkthrough:`Start the new route with 1.
Copy 2 from [2, 1], then copy 1.
Return [1, 2, 1].`,explanation:"The supplied continuation stays in travel order and can still be used elsewhere.",timeComplexity:"O(L + 1)",spaceComplexity:"O(L + 1)",variables:{L:"Number of moves in the continuation. Space includes the returned route."},example:`first = 1
continuation = [2, 1]
Output = [1, 2, 1]`}],n=[{args:[1,[2,1]],want:[1,2,1]},{args:[2,[]],want:[2]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
