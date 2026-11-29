const e="Given integers pushed onto a stack in order, return a list recording the minimum after each push. Return an empty list if there are no pushes.\n\n**Examples**\n\n```text\nvalues = [5, 2, 4]\nOutput = [5, 2, 2]\n```\n\n```text\nvalues = []\nOutput = []\n```",n=[{title:"Keep a minimum at every depth",intuition:"The minimum after a push is the smaller of the old minimum and the pushed value. Recording it at that depth makes undoing possible.",approach:"Begin with no recorded minima. Return the minimum history.",hints:["What would pop need to know after removing the current minimum?"],code:`function solve(values) {
    const minima = [];
    for (const value of values) {
        if (minima.length === 0) {
            minima.push(value);
        } else {
            minima.push(Math.min(minima.at(-1), value));
        }
    }
    return minima;
}`,pythonCode:`def solve(values):
    minima = []
    for value in values:
        if len(minima) == 0:
            minima.append(value)
        else:
            minima.append(min(minima[-1], value))
    return minima`,englishPseudocode:{javascript:`FUNCTION keep a minimum at every depth
    Begin with no recorded minima
    For each push:
        For the first value, record that value as the minimum
        Otherwise record the lower of the old minimum and the new value
    Return the minimum history`,python:`FUNCTION keep a minimum at every depth
    Begin with no recorded minima
    For each push:
        For the first value, record that value as the minimum
        Otherwise record the lower of the old minimum and the new value
    Return the minimum history`},walkthrough:`Push 5 to record [5]. Push 2 to record [5, 2].
Push 4: the minimum stays 2, so record another 2.
Return [5, 2, 2].`,pythonWalkthrough:`Push 5 to record [5]. Push 2 to record [5, 2].
Push 4: the minimum stays 2, so record another 2.
Return [5, 2, 2].`,explanation:"Removing the newest entry from both stacks reveals the minimum of exactly the remaining values, including duplicate minima.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"Number of values pushed."},example:`values = [5, 2, 4]
Output = [5, 2, 2]`}],t=[{args:[[5,2,4]],want:[5,2,2]},{args:[[]],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
