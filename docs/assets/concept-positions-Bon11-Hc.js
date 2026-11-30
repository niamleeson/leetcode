const t="A shelf has n occupied slots numbered from zero through n minus one. Return their numbers in order. There may be no occupied slots.\n\n**Examples**\n\n```text\nn = 3\nOutput = [0, 1, 2]\n```\n\n```text\nn = 0\nOutput = []\n```",e=[{title:"List the occupied shelf numbers",intuition:"There are exactly n valid positions when numbering starts at zero.",approach:"Create the consecutive positions beginning at zero and stopping before the occupied count.",hints:["What is the last valid position when there is only one slot?"],code:`function solve(n) {
    const slots = [];
    for (let i = 0; i < n; i++) {
        slots.push(i);
    }
    return slots;
}`,pythonCode:`def solve(n):
    slots = []
    for i in range(n):
        slots.append(i)
    return slots`,englishPseudocode:{javascript:`FUNCTION list the occupied shelf numbers
    Begin with an empty list of shelf numbers
    Visit the positions starting at zero, stopping after the requested number of slots
    Return the visited positions`,python:`FUNCTION list the occupied shelf numbers
    Begin with an empty list of shelf numbers
    Visit the positions starting at zero, stopping after the requested number of slots
    Return the visited positions`},walkthrough:`With n = 3, visit slots 0, 1, and 2.
Three slots have been listed. Return [0, 1, 2].`,pythonWalkthrough:`With n = 3, visit slots 0, 1, and 2.
Three slots have been listed. Return [0, 1, 2].`,explanation:"An array of length n ends at position n minus one because its first item is already at zero.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of slots, also the output size"},example:`n = 3
Output = [0, 1, 2]`}],n=[{args:[3],want:[0,1,2]},{args:[0],want:[]},{args:[1],want:[0]}],s={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,s as default,t as descriptionMarkdown,e as solutions};
