const e="Return the two-digit fingerprints of every adjacent pair of decimal digits supplied as integers. Return an empty list if no pair fits.\n\n**Examples**\n\n```text\ndigits = [4, 7, 2, 0]\nOutput = [47, 72, 20]\n```\n\n```text\ndigits = [0, 3, 0]\nOutput = [3, 30]\n```",n=[{title:"Roll a two-digit fingerprint",intuition:"When the window moves right, its old ones digit is the new tens digit.",approach:"Build the first pair, then keep only the old ones digit and bring in the next digit.",hints:["Which part of 47 belongs in the next pair when a 2 arrives?"],code:`function solve(digits) {
    if (digits.length < 2) return [];
    let key = digits[0] * 10 + digits[1];
    const keys = [key];
    for (let i = 2; i < digits.length; i++) {
        key = (key % 10) * 10 + digits[i];
        keys.push(key);
    }
    return keys;
}`,pythonCode:`def solve(digits):
    if len(digits) < 2:
        return []
    key = digits[0] * 10 + digits[1]
    keys = [key]
    for i in range(2, len(digits)):
        key = (key % 10) * 10 + digits[i]
        keys.append(key)
    return keys`,englishPseudocode:{javascript:`FUNCTION roll a two-digit fingerprint
    If no pair fits, return an empty list
    Form and record the number represented by the first two digits
    For each later digit:
        Keep the previous ones digit as the new tens digit
        Add the incoming digit and record the new number
    Return all recorded fingerprints`,python:`FUNCTION roll a two-digit fingerprint
    If no pair fits, return an empty list
    Form and record the number represented by the first two digits
    For each later digit:
        Keep the previous ones digit as the new tens digit
        Add the incoming digit and record the new number
    Return all recorded fingerprints`},walkthrough:`1. For [4, 7, 2, 0], record 47.
2. Keep 7 and append 2 to get 72.
3. Keep 2 and append 0 to get 20.
4. Return [47, 72, 20].`,pythonWalkthrough:`1. For [4, 7, 2, 0], record 47.
2. Keep 7 and append 2 to get 72.
3. Keep 2 and append 0 to get 20.
4. Return [47, 72, 20].`,explanation:"This two-digit version is exact. Longer rolling hashes often reduce values modulo a smaller number, where different windows can share a fingerprint.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of digits"},example:`digits = [4, 7, 2, 0]
Output = [47, 72, 20]`}],t=[{args:[[4,7,2,0]],want:[47,72,20]},{args:[[0,3,0]],want:[3,30]},{args:[[]],want:[]}],i={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,i as default,e as descriptionMarkdown,n as solutions};
