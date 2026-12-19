const t='Write solve(words, target). Starting with the first word, take whole words in order until you have exactly target letters. Return the number of words taken, or −1 if this is impossible. All words contain one or more lowercase English letters and target is positive. Only the lengths matter here.\n\n**Examples**\n\n```text\nsolve(["sun","day","light"], 6)\nOutput = 2\n```\n\n```text\nsolve(["sun","day","light"], 4)\nOutput = -1\n```',e={question:"After reading 3 letters, the next word would bring you to 6. Can you still reach a target of 4?",answer:"Every additional word increases the length. Once the total crosses 4 it can never come back. Only the totals after complete words are legal stopping points."},n=[{title:"Find a stopping point by length",code:`function solve(words, target) {
    let total = 0;
    for (let i = 0; i < words.length; i++) {
        total += words[i].length;
        if (total === target) return i + 1;
        if (total > target) return -1;
    }
    return -1;
}`,pythonCode:`def solve(words, target):
    total = 0
    for i, word in enumerate(words):
        total += len(word)
        if total == target:
            return i + 1
        if total > target:
            return -1
    return -1`,englishPseudocode:{javascript:`FUNCTION find the number of words
    Start the total at zero
    For each word in order
        Add its length
        If the total matches, return the number of words read
        If the total is too large, return −1
    Return −1`,python:`FUNCTION find the number of words
    Start the total at zero
    For each word in order
        Add its length
        If the total matches, return the number of words read
        If the total is too large, return −1
    Return −1`},walkthrough:'For ["sun", "day", "light"] and target 6, the first word gives total = 3. The second gives total = 6 at index 1. Return 1 + 1 = 2 words. With target 4 the same second step overshoots, so return −1.',pythonWalkthrough:'For ["sun", "day", "light"] and target 6, the first word gives total = 3. The second gives total = 6 at index 1. Return 1 + 1 = 2 words. With target 4 the same second step overshoots, so return −1.',intuition:"Mark the ends of the words on a number line. Only those positions can be reached.",approach:"Accumulate lengths and check after each addition. Return the count on equality and stop on an overshoot.",hints:["How does the zero-based index relate to the number of words read?"],explanation:"Every additional word increases the length. Once the total crosses 4 it can never come back. Only the totals after complete words are legal stopping points.",timeComplexity:"O(n)",spaceComplexity:"O(1) auxiliary space",variables:{n:"number of words"}}],o=[{args:[["sun","day","light"],6],want:2},{args:[["sun","day","light"],4],want:-1},{args:[["a"],2],want:-1},{args:[["ab","c"],2],want:1},{args:[["a","bc","def"],6],want:3}],r={descriptionMarkdown:t,designCheck:e,solutions:n,cases:o};export{o as cases,r as default,t as descriptionMarkdown,e as designCheck,n as solutions};
