const e=`Given two lists of email addresses, return whether the accounts share at least one email.

**Examples**

\`\`\`text
first = ["a", "b"]
second = ["c", "b"]
Output = true
\`\`\`

\`\`\`text
first = ["a"]
second = ["b"]
Output = false
\`\`\``,n=[{title:"Link accounts by one shared email",intuition:"One shared email is enough to connect two accounts in an account graph.",approach:"Index the first account’s addresses and test the second account against that set.",hints:["What information links two accounts even if many people have the same name?"],code:`function solve(first, second) {
    const emails = new Set(first);
    return second.some(email => emails.has(email));
}`,pythonCode:`def solve(first, second):
    emails = set(first)
    return any(email in emails for email in second)`,englishPseudocode:{javascript:`FUNCTION link accounts by one shared email
    Record the addresses used by the first account
    Inspect each address from the second account:
        Return true as soon as an address appears in both
    Return false when no address matches`,python:`FUNCTION link accounts by one shared email
    Record the addresses used by the first account
    Inspect each address from the second account:
        Return true as soon as an address appears in both
    Return false when no address matches`},walkthrough:`First ["a","b"], second ["c","b"].
The lookup misses c, then finds b.
Return true.`,pythonWalkthrough:`First ["a","b"], second ["c","b"].
The lookup misses c, then finds b.
Return true.`,explanation:"In the full problem a chain of shared addresses can merge accounts that share no address directly.",timeComplexity:"O(A + B)",spaceComplexity:"O(A)",variables:{A:"number of addresses in the first list",B:"number of addresses in the second list"},example:`first = ["a", "b"]
second = ["c", "b"]
Output = true`}],s=[{args:[["a","b"],["c","b"]],want:!0},{args:[["a"],["b"]],want:!1}],t={descriptionMarkdown:e,solutions:n,cases:s};export{s as cases,t as default,e as descriptionMarkdown,n as solutions};
