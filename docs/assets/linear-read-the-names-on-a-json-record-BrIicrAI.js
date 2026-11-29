const e='A JSON object has only lowercase ASCII field names. Return its own top-level field names in alphabetical order.\n\n**Examples**\n\n```text\nrecord = {"b": null, "a": 0}\nOutput = ["a", "b"]\n```\n\n```text\nrecord = {}\nOutput = []\n```',n=[{title:"Read the names on a JSON record",intuition:"A record’s fields exist independently of the values inside them, including null and zero.",approach:"Collect the object’s own keys and sort the names.",hints:["Does a field named x disappear when its value is null?"],code:`function solve(record) {
    return Object.keys(record).sort();
}`,pythonCode:`def solve(record):
    return sorted(record.keys())`,englishPseudocode:{javascript:`FUNCTION read the names on a json record
    Collect the names of fields directly on the record
    Put those names in alphabetical order and return them`,python:`FUNCTION read the names on a json record
    Collect the names of fields directly on the record
    Put those names in alphabetical order and return them`},walkthrough:`1. For {b: null, a: 0}, the field names are b and a.
2. Their values do not affect membership.
3. Sort the names and return ['a', 'b'].`,pythonWalkthrough:`1. For {b: null, a: 0}, the field names are b and a.
2. Their values do not affect membership.
3. Sort the names and return ['a', 'b'].`,explanation:"Top-level keys describe the record itself; nested records are not visited.",timeComplexity:"O(F log F × L)",spaceComplexity:"O(F)",variables:{F:"number of fields",L:"maximum field-name length for comparisons"},example:`record = {"b": null, "a": 0}
Output = ["a", "b"]`}],t=[{args:[{b:null,a:0}],want:["a","b"]},{args:[{}],want:[]},{args:[{a:{}}],want:["a"]}],a={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,a as default,e as descriptionMarkdown,n as solutions};
