const e='A lowercase ASCII line may contain commas. Return every field in order, preserving empty fields at either end or between commas. Even an empty line has one empty field.\n\n**Examples**\n\n```text\ntext = "a,,b,"\nOutput = ["a", "", "b", ""]\n```\n\n```text\ntext = ""\nOutput = [""]\n```',t=[{title:"Read a line of comma-separated fields",intuition:"Each comma finishes a field. The end of the line finishes one more field.",approach:"Remember the start of the current field. Save it at a separator or at the end, then move the start past that boundary.",hints:["Why does a trailing comma still create one last field?"],code:`function solve(text) {
    const fields = [];
    let start = 0;
    for (let i = 0; i <= text.length; i++) {
        if (i === text.length || text[i] === ',') {
            fields.push(text.slice(start, i));
            start = i + 1;
        }
    }
    return fields;
}`,pythonCode:`def solve(text):
    fields = []
    start = 0
    for i in range(len(text) + 1):
        if i == len(text) or text[i] == ',':
            fields.append(text[start:i])
            start = i + 1
    return fields`,englishPseudocode:{javascript:`FUNCTION read a line of comma-separated fields
    Start the first field at the beginning of the text
    Visit positions through the end boundary:
        If this position is a comma or the end:
            Save all characters since the field began, even if none
            Start the next field immediately after this boundary
    Return the fields in order`,python:`FUNCTION read a line of comma-separated fields
    Start the first field at the beginning of the text
    Visit positions through the end boundary:
        If this position is a comma or the end:
            Save all characters since the field began, even if none
            Start the next field immediately after this boundary
    Return the fields in order`},walkthrough:`1. Read 'a,,b,'.
2. The first comma closes 'a'.
3. The next comma closes an empty field.
4. The third closes 'b'.
5. At the end, save the empty field after that final comma.
6. Return ['a', '', 'b', ''].`,pythonWalkthrough:`1. Read 'a,,b,'.
2. The first comma closes 'a'.
3. The next comma closes an empty field.
4. The third closes 'b'.
5. At the end, save the empty field after that final comma.
6. Return ['a', '', 'b', ''].`,explanation:"Treating the end like a delimiter means the last field follows the same rule as the others.",timeComplexity:"O(N + 1)",spaceComplexity:"O(N + 1)",variables:{N:"number of input characters; the result contains at least one field"},example:`text = "a,,b,"
Output = ["a", "", "b", ""]`}],n=[{args:["a,,b,"],want:["a","","b",""]},{args:[""],want:[""]},{args:[","],want:["",""]}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
