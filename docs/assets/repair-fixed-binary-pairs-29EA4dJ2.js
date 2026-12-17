const e='Write `solve(s)` for an even-length binary string. Return the fewest flips needed so that you can split it into constant blocks of even length. A flip changes one character. Blocks may have different values.\n\n**Examples**\n\n```text\ns = "011100"\nOutput = 1\n```\n\n```text\ns = "0110"\nOutput = 2\n```',n={question:"Which two positions must share a value in every valid final string? Why can you decide their cost independently of the next two positions?",answer:"Starting at zero, every block ends at an even boundary. Each pair (0, 1), (2, 3), and so on lies inside a single block. Making each pair constant already gives a valid partition."},t=[{title:"Make each fixed pair agree",intuition:"A valid block has room for a whole number of two-character pairs. A pair like 01 needs one flip regardless of whether you choose 00 or 11.",approach:"Read two characters at a time, count one if they differ, and return the count.",hints:["Can a boundary occur between indices 2 and 3?","After repairing every two-character block, do you need to merge any blocks to satisfy the rules?"],explanation:"Every unequal pair forces at least one flip. These pairs occupy disjoint positions, and one flip suffices in each. This achieves the lower bound.",code:`function solve(s) {
    let flips = 0;
    for (let i = 0; i < s.length; i += 2) {
        if (s[i] !== s[i + 1]) flips++;
    }
    return flips;
}`,pythonCode:`def solve(s):
    flips = 0
    for i in range(0, len(s), 2):
        if s[i] != s[i + 1]:
            flips += 1
    return flips`,englishPseudocode:{javascript:`FUNCTION make each fixed pair agree
    Start the flip count at zero
    Visit even indices in order
        Compare this character with the next one and count a mismatch
    Return the count`,python:`FUNCTION make each fixed pair agree
    Start the flip count at zero
    Visit even indices in order
        Compare this character with the next one and count a mismatch
    Return the count`},walkthrough:`1. Split 011100 into 01, 11, and 00. The first pair contributes one flip. The two equal pairs contribute zero.
2. Changing the first 0 to 1 gives 111100, partitionable as 1111 and 00. Return 1.`,pythonWalkthrough:`1. Split 011100 into 01, 11, and 00. The first pair contributes one flip. The two equal pairs contribute zero.
2. Changing the first 0 to 1 gives 111100, partitionable as 1111 and 00. Return 1.`,timeComplexity:"O(n)",spaceComplexity:"O(1)",variables:{n:"number of characters"},example:`s = "011100"
Output = 1`}],i=[{args:["011100"],want:1},{args:["0110"],want:2},{args:["1100"],want:0},{args:["10"],want:1},{args:["00011011"],want:2}],a={descriptionMarkdown:e,designCheck:n,solutions:t,cases:i};export{i as cases,a as default,e as descriptionMarkdown,n as designCheck,t as solutions};
