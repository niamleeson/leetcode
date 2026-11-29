const e=`A lowercase ASCII string can also contain commas. Starting at a valid boundary from zero through the text length, return the characters before the next comma or the end. The answer can be empty.

**Examples**

\`\`\`text
text = "a,cd,e"
start = 2
Output = "cd"
\`\`\`

\`\`\`text
text = ",a"
start = 0
Output = ""
\`\`\``,t=[{title:"Read one field up to a separator",intuition:"A delimiter marks where the current token stops.",approach:"Advance a cursor over field characters, leaving the delimiter unconsumed.",hints:["What should the field be if start points at a comma?"],code:`function solve(text, start) {
    let end = start;
    while (end < text.length && text[end] !== ',') end++;
    return text.slice(start, end);
}`,pythonCode:`def solve(text, start):
    end = start
    while end < len(text) and text[end] != ',':
        end += 1
    return text[start:end]`,englishPseudocode:{javascript:`FUNCTION read one field up to a separator
    Record the beginning of the requested field
    Advance until the cursor reaches a comma or the end of the string
    Return the letters traversed before that boundary`,python:`FUNCTION read one field up to a separator
    Record the beginning of the requested field
    Advance until the cursor reaches a comma or the end of the string
    Return the letters traversed before that boundary`},walkthrough:`1. In 'a,cd,e' start at position 2.
2. The cursor passes c and d, then stops at the comma.
3. Return 'cd'.`,pythonWalkthrough:`1. In 'a,cd,e' start at position 2.
2. The cursor passes c and d, then stops at the comma.
3. Return 'cd'.`,explanation:"The substring ends just before the first delimiter, including when a delimiter appears immediately.",timeComplexity:"O(K + 1)",spaceComplexity:"O(K)",variables:{K:"number of characters in the returned field"},example:`text = "a,cd,e"
start = 2
Output = "cd"`}],n=[{args:["a,cd,e",2],want:"cd"},{args:[",a",0],want:""},{args:["ab",2],want:""}],a={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,a as default,e as descriptionMarkdown,t as solutions};
