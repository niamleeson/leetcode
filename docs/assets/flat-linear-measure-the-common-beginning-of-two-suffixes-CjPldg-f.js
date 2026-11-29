const e=`Two valid indices mark suffixes of a lowercase ASCII word. Return how many initial letters they share.

**Examples**

\`\`\`text
word = "banana"
first = 1
second = 3
Output = 3
\`\`\`

\`\`\`text
word = "ab"
first = 0
second = 1
Output = 0
\`\`\``,n=[{args:["banana",1,3],want:3},{args:["ab",0,1],want:0}],t=[{title:"Measure the common beginning of two suffixes",intuition:"The shared beginning ends at the first mismatch or when the shorter suffix ends.",approach:"Begin with an empty shared prefix. While both suffixes still contain a next letter. Return its length.",hints:["Which two indices move together?"],code:`function solve(word, first, second) {
    let size = 0;
    while ((((first + size) < word.length) && ((second + size) < word.length))) {
        if ((word[(first + size)] !== word[(second + size)])) {
            break;
        }
        size += 1;
    }
    return size;
}`,pythonCode:`def solve(word, first, second):
    size = 0
    while first + size < len(word) and second + size < len(word):
        if word[first + size] != word[second + size]:
            break
        size += 1
    return size`,englishPseudocode:{javascript:`FUNCTION measure the common beginning of two suffixes
    Begin with an empty shared prefix
    While both suffixes still contain a next letter:
        If the letters differ, stop
        Otherwise extend the shared prefix by one
    Return its length`,python:`FUNCTION measure the common beginning of two suffixes
    Begin with an empty shared prefix
    While both suffixes still contain a next letter:
        If the letters differ, stop
        Otherwise extend the shared prefix by one
    Return its length`},walkthrough:`1. Compare the suffixes at 1 and 3 in banana: anana and ana.
2. They agree on a, n and a. The second suffix ends.
3. Return 3.`,pythonWalkthrough:`1. Compare the suffixes at 1 and 3 in banana: anana and ana.
2. They agree on a, n and a. The second suffix ends.
3. Return 3.`,explanation:"No later agreement can extend a prefix past its first unequal letter.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of letters"},example:`word = "banana"
first = 1
second = 3
Output = 3`}],s={descriptionMarkdown:e,cases:n,solutions:t};export{n as cases,s as default,e as descriptionMarkdown,t as solutions};
