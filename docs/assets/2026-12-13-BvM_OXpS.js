const r=1844,e="2026-12-13",t={kind:"same-approach",summary:"The catalog and daily solutions visit the odd indices and use the preceding letter to decode each digit.",details:["The catalog’s TypeScript and Python versions read from a character array and write each replacement back into it.","The daily solutions read the original string and write to a separate character array. Both ways use the same preceding letter because even indices always keep their original values."]},i=[{title:"Shift the letter before each digit",code:`var replaceDigits = function(s) {
    const letters = s.split('');
    for (let i = 1; i < s.length; i += 2) {
        const previousCode = s.charCodeAt(i - 1);
        const offset = Number(s[i]);
        letters[i] = String.fromCharCode(previousCode + offset);
    }
    return letters.join('');
};`,pythonCode:`class Solution:
    def replaceDigits(self, s: str) -> str:
        letters = list(s)
        for i in range(1, len(s), 2):
            previous_code = ord(s[i - 1])
            offset = int(s[i])
            letters[i] = chr(previous_code + offset)
        return ''.join(letters)`,intuition:"Treat each letter and the digit after it as a pair. In b2, the b stays in place and the 2 becomes d, two letters after b. Each pair tells you everything you need to fill its two output positions.",approach:"Copy the input characters into a buffer. Visit indices 1, 3, 5, and so on. Add the numeric value of each digit to the character code of the letter on its left. Convert the sum back to a letter and write it over the digit. Join the buffer to form the answer.",hints:["Which indices already hold their final letters?","For the pair b2, how far apart are the character codes of b and the target letter d?","If the input ends with a letter, what happens to it when you start with a copy and update only the odd indices?"],englishPseudocode:{javascript:`FUNCTION replace the digits with letters
    Copy the string into a list of characters
    Visit each digit position, starting at index one and moving two positions at a time
        Read the character code of the letter immediately to the left
        Convert the digit at the current position to a number
        Write the letter whose code is the previous letter’s code plus that number
    Join the characters into one string and return it`,python:`CLASS Solution
    FUNCTION replace the digits with letters
        Copy the string into a list of characters
        Visit each digit position, starting at index one and moving two positions at a time
            Read the character code of the letter immediately to the left
            Convert the digit at the current position to a number
            Write the letter whose code is the previous letter’s code plus that number
        Join the characters into one string and return it`},explanation:`The lowercase English letters have consecutive character codes. Adding 2 to the code for b gives the code for d. More generally, adding the digit’s value advances exactly that many letters. The input guarantees that the result stays within the alphabet.

The loop visits every digit once. Its left neighbor is always an original letter at an even index, so earlier replacements cannot affect the shift. A final unpaired letter is already in the buffer, including when the entire input is one letter.`,timeComplexity:"O(N)",spaceComplexity:"O(N) auxiliary space",variables:{N:"number of characters in the input string"},timeComplexityBreakdown:{variables:"N is the length of s.",phases:[{label:"Copy the N input characters into the buffer",cost:"O(N)"},{label:"Compute and write one letter for each of the floor(N / 2) digits",cost:"O(N)"},{label:"Join the N characters into the returned string",cost:"O(N)"}],simplifications:["Each phase takes linear time, so the full transformation takes O(N)."],note:"The character buffer holds N entries even when the returned string is excluded from the space count."},example:`s = "b2m0x2q"
Output = "bdmmxzq"`,walkthrough:`Start with "b2m0x2q". Its digits sit at indices 1, 3, and 5.

1. At index 1, the letter on the left is b. Move two letters forward, through c to d. The buffer now reads "bdm0x2q".
2. At index 3, the digit is 0. Move zero letters from m, so the replacement is another m. The buffer now reads "bdmmx2q".
3. At index 5, move two letters forward from x, through y to z. The buffer now reads "bdmmxzq".
4. The next odd index would be 7, past the end. The final q was already in the buffer. Join the characters and return "bdmmxzq".`,pythonWalkthrough:`Start with "b2m0x2q". Its digits sit at indices 1, 3, and 5.

1. At index 1, the letter on the left is b. Move two letters forward, through c to d. The buffer now reads "bdm0x2q".
2. At index 3, the digit is 0. Move zero letters from m, so the replacement is another m. The buffer now reads "bdmmx2q".
3. At index 5, move two letters forward from x, through y to z. The buffer now reads "bdmmxzq".
4. The next odd index would be 7, past the end. The final q was already in the buffer. Join the characters and return "bdmmxzq".`}],n={id:1844,date:e,comparison:t,solutions:i};export{t as comparison,e as date,n as default,r as id,i as solutions};
