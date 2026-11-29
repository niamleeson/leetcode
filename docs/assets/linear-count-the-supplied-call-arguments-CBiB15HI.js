const e="The input list contains JSON values. Forward them as separate arguments to a variadic helper and return its argument count. A nested list counts as one argument.\n\n**Examples**\n\n```text\nitems = [null, [1, 2], false]\nOutput = 3\n```\n\n```text\nitems = []\nOutput = 0\n```",t=[{title:"Count the supplied call arguments",intuition:"A variadic parameter collects the actual arguments passed at the call boundary.",approach:"Expand the outer list when calling a helper that collects its arguments, then read the number collected.",hints:["If one argument itself is a list, should its contents become extra arguments?"],code:`function solve(items) {
    function count(...args) { return args.length; }
    return count(...items);
}`,pythonCode:`def solve(items):
    def count(*args):
        return len(args)
    return count(*items)`,englishPseudocode:{javascript:`FUNCTION count the supplied call arguments
    Define a helper that collects however many arguments it receives
        Return the number of collected arguments
    Pass the outer list's entries as separate arguments to the helper
    Return its count`,python:`FUNCTION count the supplied call arguments
    Define a helper that collects however many arguments it receives
        Return the number of collected arguments
    Pass the outer list's entries as separate arguments to the helper
    Return its count`},walkthrough:`1. Expand [null, [1, 2], false] into three arguments.
2. The middle list is a single value.
3. The receiving helper counts 3 and returns 3.`,pythonWalkthrough:`1. Expand [null, [1, 2], false] into three arguments.
2. The middle list is a single value.
3. The receiving helper counts 3 and returns 3.`,explanation:"Only the outer list is expanded. The helper counts arguments regardless of their types.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of arguments copied into the helper call"},example:`items = [null, [1, 2], false]
Output = 3`}],n=[{args:[[null,[1,2],!1]],want:3},{args:[[]],want:0},{args:[[[3]]],want:1}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
