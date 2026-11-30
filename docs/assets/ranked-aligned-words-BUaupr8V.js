const t=`Given a string, a positive word width and a start offset, split the remaining text into complete nonoverlapping words of that width. Ignore an incomplete tail.

**Examples**

~~~text
text = "xbarfooz"
width = 3
start = 1
Output = ["bar", "foo"]
~~~

~~~text
text = "abcd"
width = 3
start = 2
Output = []
~~~`,e=[{args:["xbarfooz",3,1],want:["bar","foo"]},{args:["abcd",3,2],want:[]},{args:["aaaa",2,0],want:["aa","aa"]}],n=[{title:"Read complete words from one alignment",intuition:"A concatenation consists of whole equal-width words. Moving by a whole word keeps every later comparison on the same alignment.",approach:`Begin at the supplied offset
While a full word fits
    Save its letters and advance by the word width
Return all complete words from this alignment`,hints:["Where does the next word begin after consuming the current word?"],code:`function solve(text, width, start) {
    const out = [];
    for (let i = start; i + width <= text.length; i += width) {
        out.push(text.slice(i, i + width));
    }
    return out;
}`,pythonCode:`def solve(text, width, start):
    out = []
    for i in range(start, len(text) - width + 1, width):
        out.append(text[i:i + width])
    return out`,englishPseudocode:{javascript:`FUNCTION read complete words from one alignment
    Begin at the supplied offset
    While a full word fits
        Save its letters and advance by the word width
    Return all complete words from this alignment`,python:`FUNCTION read complete words from one alignment
    Begin at the supplied offset
    While a full word fits
        Save its letters and advance by the word width
    Return all complete words from this alignment`},walkthrough:"Start after x at position one. Read bar, then advance three and read foo. Only z is left, so stop and return both full words.",pythonWalkthrough:"Start after x at position one. Read bar, then advance three and read foo. Only z is left, so stop and return both full words.",explanation:"A concatenation consists of whole equal-width words. Moving by a whole word keeps every later comparison on the same alignment. Start after x at position one. Read bar, then advance three and read foo. Only z is left, so stop and return both full words.",example:`text = "xbarfooz"
width = 3
start = 1
Output = ["bar", "foo"]`,timeComplexity:"O(N)",spaceComplexity:"O(N) including output",variables:{N:"length of the input string"}}],o={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,o as default,t as descriptionMarkdown,n as solutions};
