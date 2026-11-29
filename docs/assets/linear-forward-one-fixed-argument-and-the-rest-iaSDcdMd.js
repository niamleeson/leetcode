const e=`Call a variadic helper with first followed by the entries in extras. Return exactly the argument list the helper receives, in order. The values may be any JSON values.

**Examples**

\`\`\`text
first = "a"
extras = [null, ["b"]]
Output = ["a", null, ["b"]]
\`\`\`

\`\`\`text
first = 1
extras = []
Output = [1]
\`\`\``,t=[{title:"Forward one fixed argument and the rest",intuition:"A call can place ordinary arguments before a group of forwarded arguments.",approach:"Forward extras after the fixed first value. Have the receiving function collect and return all arguments.",hints:["What should the receiving function see if extras is empty?"],code:`function solve(first, extras) {
    function collect(...args) { return args; }
    return collect(first, ...extras);
}`,pythonCode:`def solve(first, extras):
    def collect(*args):
        return list(args)
    return collect(first, *extras)`,englishPseudocode:{javascript:`FUNCTION forward one fixed argument and the rest
    Define a helper that records all incoming arguments in order
    Call it with the fixed first argument
        Follow that argument with each of the supplied extras
    Return the recorded argument list`,python:`FUNCTION forward one fixed argument and the rest
    Define a helper that records all incoming arguments in order
    Call it with the fixed first argument
        Follow that argument with each of the supplied extras
    Return the recorded argument list`},walkthrough:`1. With first 'a' and extras [null, ['b']], the helper receives 'a', then null, then the nested list as one argument.
2. Return ['a', null, ['b']].`,pythonWalkthrough:`1. With first 'a' and extras [null, ['b']], the helper receives 'a', then null, then the nested list as one argument.
2. Return ['a', null, ['b']].`,explanation:"Forwarding supplies exactly one argument per outer-list entry, even when the entry is itself a container.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of forwarded extras"},example:`first = "a"
extras = [null, ["b"]]
Output = ["a", null, ["b"]]`}],n=[{args:["a",[null,["b"]]],want:["a",null,["b"]]},{args:[1,[]],want:[1]},{args:[null,[!1]],want:[null,!1]}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
