const e=`Each original node i has a distinct copy whose node number is copies[i]. Given a list of original random-link targets, return their corresponding copy targets. A target of -1 stays absent.

**Examples**

\`\`\`text
targets = [1, -1, 0]
copies = [10, 11]
Output = [11, -1, 10]
\`\`\`

\`\`\`text
targets = [-1]
copies = [8]
Output = [-1]
\`\`\``,t=[{title:"Translate a random link to its copy",intuition:"Random links refer to node identity even when two nodes hold the same value.",approach:"Use an original-to-copy lookup for each nonempty arrow.",hints:["Build a copy for every possible target before wiring these links."],code:`function solve(targets, copies) {
    let result = [];
    for (const target of targets) {
        if (target === -1) {
            result.push(-1);
        } else {
            result.push(copies[target]);
        }
    }
    return result;
}`,pythonCode:`def solve(targets, copies):
    result = []
    for target in targets:
        if target == -1:
            result.append(-1)
        else:
            result.append(copies[target])
    return result`,englishPseudocode:{javascript:`FUNCTION rebuild the random links
    For each original target:
        Preserve an absent link
        Otherwise follow the original-to-copy lookup
    Return the copy targets in order`,python:`FUNCTION rebuild the random links
    For each original target:
        Preserve an absent link
        Otherwise follow the original-to-copy lookup
    Return the copy targets in order`},walkthrough:`1. Original nodes 0 and 1 have copies 10 and 11.
2. Target 1 translates to 11, absent stays -1, and target 0 translates to 10.
3. Return [11,-1,10].`,pythonWalkthrough:`1. Original nodes 0 and 1 have copies 10 and 11.
2. Target 1 translates to 11, absent stays -1, and target 0 translates to 10.
3. Return [11,-1,10].`,explanation:"Separating node creation from wiring handles forward links and cycles without recursive copying.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of input elements."},example:`targets = [1, -1, 0]
copies = [10, 11]
Output = [11, -1, 10]`}],n=[{args:[[1,-1,0],[10,11]],want:[11,-1,10]},{args:[[-1],[8]],want:[-1]}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
