const n=`Given the current path components and one new component of a Unix-style absolute path, update and return the components. An empty component or . stays put. A .. moves up one level when possible. Any other component is a directory name.

**Examples**

\`\`\`text
parts = ["a", "b"]
component = ".."
Output = ["a"]
\`\`\`

\`\`\`text
parts = []
component = ".."
Output = []
\`\`\`

\`\`\`text
parts = []
component = "..."
Output = ["..."]
\`\`\``,e=[{title:"Process one directory component",intuition:"The current path is the stack of directories entered but not yet left. Its last name identifies the current directory.",approach:"If the component means stay in place, return the current path. Return the resulting components.",hints:["At the root there is no directory name to remove."],code:`function solve(parts, component) {
    if (component === "" || component === ".") {
        return parts;
    }
    if (component === "..") {
        if (parts.length > 0) {
            parts.pop();
        }
    } else {
        parts.push(component);
    }
    return parts;
}`,pythonCode:`def solve(parts, component):
    if component == "" or component == ".":
        return parts
    if component == "..":
        if len(parts) > 0:
            parts.pop()
    else:
        parts.append(component)
    return parts`,englishPseudocode:{javascript:`FUNCTION process one directory component
    If the component means stay in place, return the current path
    If it means go up:
        Remove the newest directory when one exists
    Otherwise enter the named directory by pushing it
    Return the resulting components`,python:`FUNCTION process one directory component
    If the component means stay in place, return the current path
    If it means go up:
        Remove the newest directory when one exists
    Otherwise enter the named directory by pushing it
    Return the resulting components`},walkthrough:`Start inside /a/b with stack [a, b].
The new component is .., so remove b.
Return [a].`,pythonWalkthrough:`Start inside /a/b with stack [a, b].
The new component is .., so remove b.
Return [a].`,explanation:"Only the entire components dot and double-dot have special navigation meaning. Longer strings of dots are ordinary names.",timeComplexity:"O(L)",spaceComplexity:"O(1)",variables:{L:"Length of the component. Appending to the input list takes amortized constant time."},example:`parts = ["a", "b"]
component = ".."
Output = ["a"]`}],t=[{args:[["a","b"],".."],want:["a"]},{args:[[],".."],want:[]},{args:[[],"..."],want:["..."]},{args:[["a"],"."],want:["a"]}],o={descriptionMarkdown:n,solutions:e,cases:t};export{t as cases,o as default,n as descriptionMarkdown,e as solutions};
