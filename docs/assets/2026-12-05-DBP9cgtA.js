const n=3561,e="2026-12-05",t={kind:"same-approach",summary:"The daily and catalog solutions both resolve the leftmost removable pair by scanning once with a stack.",details:["The catalog TypeScript puts the alphabet-gap test in a helper. The daily JavaScript computes the gap beside the stack operation and names the previous letter last.","The catalog Python combines the stack check and the gap test in one condition. The daily Python names the gap, pops on a match, and uses continue to skip appending the consumed letter. Both take O(N) time and O(N) auxiliary space."]},a=[{title:"Remove neighboring letters with a stack",code:`var resultingString = function(s) {
    const stack = [];

    for (const ch of s) {
        if (stack.length > 0) {
            const last = stack[stack.length - 1];
            const gap = Math.abs(last.charCodeAt(0) - ch.charCodeAt(0));

            // A gap of 25 joins a and z around the end of the alphabet.
            if (gap === 1 || gap === 25) {
                stack.pop();
                continue;
            }
        }

        stack.push(ch);
    }

    return stack.join("");
};`,pythonCode:`class Solution:
    def resultingString(self, s: str) -> str:
        stack = []

        for ch in s:
            if stack:
                last = stack[-1]
                gap = abs(ord(last) - ord(ch))

                # A gap of 25 joins a and z around the end of the alphabet.
                if gap == 1 or gap == 25:
                    stack.pop()
                    continue

            stack.append(ch)

        return "".join(stack)`,intuition:'Removing letters can make two previously separated letters touch. In "adcb", removing d and c brings a next to b. A stack keeps the surviving letters in order, so the last survivor is always available for the next comparison.',approach:"Read the string once from left to right. Compare each incoming letter with the last surviving letter. An absolute alphabet gap of 1 means ordinary neighbors in either order. A gap of 25 means a and z. On a match, pop the last survivor and discard the incoming letter. Otherwise, keep the incoming letter. Join the stack at the end.",hints:["After fully reducing a prefix, which letter in it will touch the next input letter?","Only the last surviving letter can form a new pair with the incoming letter. A stack gives direct access to it.","Test the absolute difference of the character codes. The permitted gaps are 1 and 25. When a pair disappears, both letters have been consumed."],englishPseudocode:{javascript:`FUNCTION find the string left after removing alphabet neighbors
    Start with an empty stack of surviving letters

    For each new letter, reading from left to right
        If any letters have survived
            Look at the most recent survivor
            Find the distance between its alphabet position and the new letter’s position
            If the letters are one position apart or are the two ends of the alphabet
                Remove the most recent survivor
                Move on to the next input letter because the new letter was removed with it
        Add the new letter to the end of the surviving letters

    Join the surviving letters in their original order and return the string`,python:`CLASS Solution
    FUNCTION find the string left after removing alphabet neighbors
        Start with an empty stack of surviving letters

        For each new letter, reading from left to right
            If any letters have survived
                Look at the most recent survivor
                Find the distance between its alphabet position and the new letter’s position
                If the letters are one position apart or are the two ends of the alphabet
                    Remove the most recent survivor
                    Move on to the next input letter because the new letter was removed with it
            Add the new letter to the end of the surviving letters

        Join the surviving letters in their original order and return the string`},explanation:"Before each new letter, the stack holds the fully reduced prefix and contains no removable pair. If the top and the new letter match, their pair is the leftmost available one because every earlier pair has already been resolved. Both letters disappear, leaving a shorter prefix that is still fully reduced. If they do not match, keeping the new letter also preserves that property. The final stack is therefore the result of applying the leftmost rule throughout.",timeComplexity:"O(N)",spaceComplexity:"O(N) auxiliary space",variables:{N:"number of letters in the input string"},timeComplexityBreakdown:{variables:"N is the length of the original string.",phases:[{label:"Visit each input letter and check at most one pair",cost:"O(N)"},{label:"Push or pop at most once per input letter",cost:"O(N) total"},{label:"Join the surviving letters",cost:"O(N) worst case"}],simplifications:["O(N) + O(N) + O(N)","O(N)"],note:"An input made of identical letters has no removable pairs, so all N letters can remain on the stack."},example:`s = "adcbzae"
Output = "e"`,notes:['The order matters for "abc". Both ab and bc are neighbors. Removing the leftmost pair ab leaves c.'],walkthrough:`Read "adcbzae" from left to right. Write the stack from bottom to top, with the most recent survivor on the right.

1. Read a. The stack is empty, so keep a. Stack = [a].
2. Read d. The top is a. The gap from a to d is 3, so keep d. Stack = [a, d].
3. Read c. The top is d. The gap from d to c is 1, so remove d and discard c. Stack = [a].
4. Read b. Removing d and c exposed a. The gap from a to b is 1, so remove a and discard b. Stack = [].
5. Read z. The stack is empty, so keep z. Stack = [z].
6. Read a. The top is z. Their gap is 25, so they meet across the alphabet boundary. Remove z and discard a. Stack = [].
7. Read e. The stack is empty, so keep e. Stack = [e].

Join the array [e] and return "e".`,pythonWalkthrough:`Read "adcbzae" from left to right. Write the stack from bottom to top, with the most recent survivor on the right.

1. Read a. The stack is empty, so keep a. Stack = [a].
2. Read d. The top is a. The gap from a to d is 3, so keep d. Stack = [a, d].
3. Read c. The top is d. The gap from d to c is 1, so remove d and discard c. Stack = [a].
4. Read b. Removing d and c exposed a. The gap from a to b is 1, so remove a and discard b. Stack = [].
5. Read z. The stack is empty, so keep z. Stack = [z].
6. Read a. The top is z. Their gap is 25, so they meet across the alphabet boundary. Remove z and discard a. Stack = [].
7. Read e. The stack is empty, so keep e. Stack = [e].

Join the list [e] and return "e".`}],o={id:3561,date:e,comparison:t,solutions:a};export{t as comparison,e as date,o as default,n as id,a as solutions};
