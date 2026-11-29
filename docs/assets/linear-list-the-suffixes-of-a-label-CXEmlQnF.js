const t='List every nonempty suffix of a lowercase ASCII word in start-position order.\n\n**Examples**\n\n```text\nword = "cab"\nOutput = ["cab", "ab", "b"]\n```\n\n```text\nword = ""\nOutput = []\n```',e=[{title:"List the suffixes of a label",intuition:"Fixing a start and keeping everything through the end creates exactly one suffix.",approach:"Slice from each valid starting position through the last character.",hints:["Does a suffix ever stop before the word ends?"],code:`function solve(word) {
    const tails = [];
    for (let i = 0; i < word.length; i++) tails.push(word.slice(i));
    return tails;
}`,pythonCode:`def solve(word):
    return [word[i:] for i in range(len(word))]`,englishPseudocode:{javascript:`FUNCTION list the suffixes of a label
    Start with an empty suffix list
    For each character position:
        Save the part of the word from that position through its end
    Return the list`,python:`FUNCTION list the suffixes of a label
    Start with an empty suffix list
    For each character position:
        Save the part of the word from that position through its end
    Return the list`},walkthrough:`1. In 'cab', start 0 gives 'cab', start 1 gives 'ab', and start 2 gives 'b'.
2. Return ['cab', 'ab', 'b'].`,pythonWalkthrough:`1. In 'cab', start 0 gives 'cab', start 1 gives 'ab', and start 2 gives 'b'.
2. Return ['cab', 'ab', 'b'].`,explanation:"A word of length N has one nonempty suffix for each of its N positions.",timeComplexity:"O(N²)",spaceComplexity:"O(N²)",variables:{N:"number of letters, counting all copied suffix characters in the cost"},example:`word = "cab"
Output = ["cab", "ab", "b"]`}],a=[{args:["cab"],want:["cab","ab","b"]},{args:[""],want:[]},{args:["aa"],want:["aa","a"]}],n={descriptionMarkdown:t,solutions:e,cases:a};export{a as cases,n as default,t as descriptionMarkdown,e as solutions};
