const e='Write `solve(s, slots)`. The lowercase string s has a group of distinct zero-based indices supplied in increasing order. You can rearrange the letters in those slots freely. Return the alphabetically smallest resulting string. All other positions must keep their original letters. An empty group leaves s unchanged.\n\n**Examples**\n\n```text\ns = "dcab"\nslots = [0, 3]\nOutput = "bcad"\n```\n\n```text\ns = "gzcab"\nslots = [0, 2, 4]\nOutput = "bzcag"\n```',t=[{title:"Fill one swap group in index order",intuition:"Compare two candidate strings at the earliest slot where they differ. Putting the smallest available letter there wins regardless of later choices.",approach:"Collect the letters in the supplied slots. Sort them and write the smallest to the earliest slot, moving through both lists in order.",hints:["Which slot has the first chance to make the result smaller?","Which letters are allowed to move into that slot?"],code:`function solve(s, slots) {
    const result = Array.from(s);
    const letters = slots.map(i => s[i]).sort();
    for (let j = 0; j < slots.length; j++) {
        result[slots[j]] = letters[j];
    }
    return result.join('');
}`,pythonCode:`def solve(s, slots):
    result = list(s)
    letters = sorted(s[i] for i in slots)
    for i, letter in zip(slots, letters):
        result[i] = letter
    return ''.join(result)`,englishPseudocode:{javascript:`FUNCTION fill one swap group in index order
    Copy the original string into writable slots.
    Collect and alphabetize the letters at the allowed indices.
    Put each letter into the next allowed index and return the joined result.`,python:`FUNCTION fill one swap group in index order
    Copy the original string into writable slots.
    Collect and alphabetize the letters at the allowed indices.
    Put each letter into the next allowed index and return the joined result.`},walkthrough:"For dcab and slots [0, 3], read d and b. Their sorted order is b, d. Write b at 0 and d at 3. The c and a in between stay put. Return bcad.",pythonWalkthrough:"For dcab and slots [0, 3], read d and b. Their sorted order is b, d. Write b at 0 and d at 3. The c and a in between stay put. Return bcad.",explanation:"If an earlier slot holds a larger letter than a later movable slot, exchanging them improves the string. Sorting removes every such inversion within the group.",timeComplexity:"O(n + k log k)",spaceComplexity:"O(n + k)",variables:{n:"length of the string",k:"number of movable positions"},example:`s = "dcab"
slots = [0, 3]
Output = "bcad"`}],s=[{args:["dcab",[0,3]],want:"bcad"},{args:["gzcab",[0,2,4]],want:"bzcag"},{args:["bad",[]],want:"bad"},{args:["zzz",[1]],want:"zzz"},{args:["dcba",[0,1,2,3]],want:"abcd"}],n={question:"In zbad, only indices 0 and 2 can trade places. Why can the b never appear at position 0?",answer:"The group holds z and a. The smallest possible first letter is a. The b stays at index 1, so the result is abzd."},a={descriptionMarkdown:e,solutions:t,cases:s,designCheck:n};export{s as cases,a as default,e as descriptionMarkdown,n as designCheck,t as solutions};
