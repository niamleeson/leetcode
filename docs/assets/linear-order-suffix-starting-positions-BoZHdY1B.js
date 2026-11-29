const t='Return the starting positions of all nonempty suffixes of a lowercase ASCII word in alphabetical order. A shorter suffix precedes a longer one beginning with the same letters.\n\n**Examples**\n\n```text\nword = "aba"\nOutput = [2, 0, 1]\n```\n\n```text\nword = "aaa"\nOutput = [2, 1, 0]\n```',e=[{title:"Order suffix starting positions",intuition:"Sort the text of the suffix while carrying its original position.",approach:"Pair every position with its suffix, sort the pairs by suffix, then read their positions.",hints:["How can you remember a suffix’s start after sorting?"],code:`function solve(word) {
    const entries = [];
    for (let i = 0; i < word.length; i++) {
        entries.push([word.slice(i), i]);
    }
    entries.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
    return entries.map(entry => entry[1]);
}`,pythonCode:`def solve(word):
    entries = [(word[i:], i) for i in range(len(word))]
    entries.sort()
    return [i for _, i in entries]`,englishPseudocode:{javascript:`FUNCTION order suffix starting positions
    For each start, save its suffix together with its position
    Sort these entries alphabetically by suffix
    Read and return the saved positions in that order`,python:`FUNCTION order suffix starting positions
    For each start, save its suffix together with its position
    Sort these entries alphabetically by suffix
    Read and return the saved positions in that order`},walkthrough:`1. For 'aba', start 0 gives 'aba', start 1 gives 'ba', and start 2 gives 'a'.
2. In order these are 'a', 'aba', 'ba'.
3. Return [2, 0, 1].`,pythonWalkthrough:`1. For 'aba', start 0 gives 'aba', start 1 gives 'ba', and start 2 gives 'a'.
2. In order these are 'a', 'aba', 'ba'.
3. Return [2, 0, 1].`,explanation:"The output is a suffix array. Writing out every suffix keeps this small example easy to inspect.",timeComplexity:"O(N² log N)",spaceComplexity:"O(N²)",variables:{N:"word length; comparing two suffixes may inspect up to N letters"},example:`word = "aba"
Output = [2, 0, 1]`}],i=[{args:["aba"],want:[2,0,1]},{args:["aaa"],want:[2,1,0]},{args:[""],want:[]}],s={descriptionMarkdown:t,solutions:e,cases:i};export{i as cases,s as default,t as descriptionMarkdown,e as solutions};
