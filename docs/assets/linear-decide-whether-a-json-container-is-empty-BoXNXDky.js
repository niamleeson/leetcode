const e='The input is a JSON list or object. Return true if the outer container has no entries. A key with value null or a list containing an empty list still counts as an entry.\n\n**Examples**\n\n```text\ncontainer = {"a": null}\nOutput = false\n```\n\n```text\ncontainer = []\nOutput = true\n```',t=[{title:"Decide whether a JSON container is empty",intuition:"Only the immediate entries determine emptiness. Every valid list position or own object key counts once.",approach:"For a list check its length. For an object count its own top-level keys.",hints:["What is the difference between an empty list and a list containing one empty list?"],code:`function solve(container) {
    if (Array.isArray(container)) return container.length === 0;
    return Object.keys(container).length === 0;
}`,pythonCode:`def solve(container):
    if isinstance(container, list):
        return len(container) == 0
    return len(container.keys()) == 0`,englishPseudocode:{javascript:`FUNCTION decide whether a json container is empty
    If the input is a list, report whether its length is zero
    Otherwise report whether the object has zero own field names`,python:`FUNCTION decide whether a json container is empty
    If the input is a list, report whether its length is zero
    Otherwise report whether the object has zero own field names`},walkthrough:`1. For {a: null}, the outer record has the key a.
2. That key counts even though its value is null.
3. There is one entry, so return false.`,pythonWalkthrough:`1. For {a: null}, the outer record has the key a.
2. That key counts even though its value is null.
3. There is one entry, so return false.`,explanation:"JavaScript enumerates keys on the object path. Python stores the outer length and can read it directly.",timeComplexity:"O(F) in JavaScript, O(1) in Python",spaceComplexity:"O(F) in JavaScript, O(1) in Python",variables:{F:"number of top-level object fields; lists use constant time and space"},example:`container = {"a": null}
Output = false`}],n=[{args:[{a:null}],want:!1},{args:[[]],want:!0},{args:[[[]]],want:!1},{args:[{}],want:!0}],i={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,i as default,e as descriptionMarkdown,t as solutions};
