const e=`A small sorted window slides one place. Remove exactly one copy of old, insert value and return the new median. old is present and the window is nonempty. Use a sorted copy for this small exercise.

**Examples**

~~~text
window = [1, 2, 2, 8]
old = 2
value = 6
Output = 4
~~~

~~~text
window = [1]
old = 1
value = -2
Output = -2
~~~`,o=[{args:[[1,2,2,8],2,6],want:4},{args:[[1],1,-2],want:-2},{args:[[1,1,3],1,2],want:2}],n=[{title:"Replace one occurrence before reading a median",intuition:"Duplicate values represent separate positions. The outgoing position removes one copy, after which the two middle ranks describe both odd and even window sizes.",approach:`Copy the window and remove one outgoing occurrence
Insert the incoming value and restore sorted order
Average the values at the lower and upper middle ranks`,hints:["Which copy count changes when the window contains two identical outgoing values?"],code:`function solve(window, old, value) {
    const row = [...window];
    row.splice(row.indexOf(old), 1);
    row.push(value);
    row.sort((a, b) => a - b);
    const mid = Math.floor(row.length / 2);
    return (row[Math.floor((row.length - 1) / 2)] + row[mid]) / 2;
}`,pythonCode:`def solve(window, old, value):
    row = list(window)
    row.remove(old)
    row.append(value)
    row.sort()
    return (row[(len(row) - 1) // 2] + row[len(row) // 2]) / 2`,englishPseudocode:{javascript:`FUNCTION replace one occurrence before reading a median
    Copy the window and remove one outgoing occurrence
    Insert the incoming value and restore sorted order
    Average the values at the lower and upper middle ranks`,python:`FUNCTION replace one occurrence before reading a median
    Copy the window and remove one outgoing occurrence
    Insert the incoming value and restore sorted order
    Average the values at the lower and upper middle ranks`},walkthrough:"Remove one two from [1,2,2,8] and keep the other. Insert six to get [1,2,6,8]. The middle entries are two and six, whose average is four.",pythonWalkthrough:"Remove one two from [1,2,2,8] and keep the other. Insert six to get [1,2,6,8]. The middle entries are two and six, whose average is four.",explanation:"Duplicate values represent separate positions. The outgoing position removes one copy, after which the two middle ranks describe both odd and even window sizes. Remove one two from [1,2,2,8] and keep the other. Insert six to get [1,2,6,8]. The middle entries are two and six, whose average is four.",example:`window = [1, 2, 2, 8]
old = 2
value = 6
Output = 4`,timeComplexity:"O(K log K)",spaceComplexity:"O(K)",variables:{K:"number of values in the window"}}],t={descriptionMarkdown:e,cases:o,solutions:n};export{o as cases,t as default,e as descriptionMarkdown,n as solutions};
