const e='Return the sorted letters of a lowercase ASCII word as one string. All rearrangements of the word must receive the same group name.\n\n**Examples**\n\n```text\nword = "tea"\nOutput = "aet"\n```\n\n```text\nword = "eat"\nOutput = "aet"\n```\n\n```text\nword = "aba"\nOutput = "aab"\n```',t=[{title:"Name a rearrangement group",intuition:"A sorted copy supplies a name determined solely by which letters are present and how often.",approach:"Put the letters in alphabetical order.",hints:["Find an order independent of the input order."],code:`function solve(word) {
    return [...word].sort().join("");
}`,pythonCode:`def solve(word):
    return "".join(sorted(word))`,englishPseudocode:{javascript:`FUNCTION name a rearrangement group
    Put the letters in alphabetical order
    Join them and return the group name`,python:`FUNCTION name a rearrangement group
    Put the letters in alphabetical order
    Join them and return the group name`},walkthrough:`Read t, e, a.
Alphabetical order gives a, e, t.
Join the letters and return aet.`,pythonWalkthrough:`Read t, e, a.
Alphabetical order gives a, e, t.
Join the letters and return aet.`,explanation:"Sorting keeps each repeated letter. Distinct multisets produce different names, so the name can be used as a hash map key.",timeComplexity:"O(L log L)",spaceComplexity:"O(L)",variables:{L:"Number of letters in the word."},example:`word = "tea"
Output = "aet"`}],a=[{args:["tea"],want:"aet"},{args:["eat"],want:"aet"},{args:["aba"],want:"aab"}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
