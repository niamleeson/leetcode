const e=`Given two nonempty strings of possible letters, build every two-letter message by choosing one letter from each key. Preserve key order and letter order.

**Examples**

\`\`\`text
first = "ab"
second = "xy"
Output = ["ax", "ay", "bx", "by"]
\`\`\`

\`\`\`text
first = "p"
second = "q"
Output = ["pq"]
\`\`\``,t=[{title:"Attach a letter from the second key",intuition:"Every first letter has the entire second set of possible continuations.",approach:"Hold one first letter fixed while generating each possible second letter.",hints:["Fix the first character while varying the second."],code:`function solve(first, second) {
    const messages = [];
    for (const a of first) {
        for (const b of second) messages.push(a + b);
    }
    return messages;
}`,pythonCode:`def solve(first, second):
    messages = []
    for a in first:
        for b in second:
            messages.append(a + b)
    return messages`,englishPseudocode:{javascript:`FUNCTION attach a letter from the second key
    For each letter on the first key:
        Pair it with every letter on the second key
        Save each finished message
    Return the messages`,python:`FUNCTION attach a letter from the second key
    For each letter on the first key:
        Pair it with every letter on the second key
        Save each finished message
    Return the messages`},walkthrough:`Keys "ab" and "xy".
Starting with a gives ax, ay.
Starting with b gives bx, by.
Return ["ax","ay","bx","by"].`,pythonWalkthrough:`Keys "ab" and "xy".
Starting with a gives ax, ay.
Starting with b gives bx, by.
Return ["ax","ay","bx","by"].`,explanation:"Adding a third digit extends each two-letter prefix by the new key’s possibilities.",timeComplexity:"O(A × B)",spaceComplexity:"O(A × B)",variables:{A:"first key size",B:"second key size"},example:`first = "ab"
second = "xy"
Output = ["ax", "ay", "bx", "by"]`}],n=[{args:["ab","xy"],want:["ax","ay","bx","by"]},{args:["p","q"],want:["pq"]}],s={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
