const e=`A regex prefix ends in an atom followed by a star. A dot atom accepts any single letter. Given whether skipping the whole pair matches and whether the shorter text matches this same pattern, decide whether the final letter can be matched.

**Examples**

~~~text
letter = "b"
atom = "a"
skipPair = false
shorterText = true
Output = false
~~~

~~~text
letter = "b"
atom = "a"
skipPair = true
shorterText = false
Output = true
~~~`,t=[{args:["b","a",!1,!0],want:!1},{args:["b","a",!0,!1],want:!0},{args:["b",".",!1,!0],want:!0},{args:["a","a",!1,!1],want:!1}],a=[{title:"Choose zero copies or one more copy",intuition:"The star repeats its preceding atom. Skipping the pair needs no matching letter; using it requires both a matching final letter and a matching shorter prefix.",approach:`If skipping the pair already succeeds, return true
Check whether the atom accepts the final letter
Use another copy only if the shorter text matched with the pair still available`,hints:["Which two symbols disappear when zero copies are used?"],code:`function solve(letter, atom, skipPair, shorterText) {
    if (skipPair) return true;
    const fits = atom === '.' || atom === letter;
    return fits && shorterText;
}`,pythonCode:`def solve(letter, atom, skipPair, shorterText):
    if skipPair:
        return True
    fits = atom == '.' or atom == letter
    return fits and shorterText`,englishPseudocode:{javascript:`FUNCTION choose zero copies or one more copy
    If skipping the pair already succeeds, return true
    Check whether the atom accepts the final letter
    Use another copy only if the shorter text matched with the pair still available`,python:`FUNCTION choose zero copies or one more copy
    If skipping the pair already succeeds, return true
    Check whether the atom accepts the final letter
    Use another copy only if the shorter text matched with the pair still available`},walkthrough:"For b and a*, skipping the pair fails. The atom a cannot consume b. Even though the shorter text matched, there is no way to use one more a. Return false.",pythonWalkthrough:"For b and a*, skipping the pair fails. The atom a cannot consume b. Even though the shorter text matched, there is no way to use one more a. Return false.",explanation:"The star repeats its preceding atom. Skipping the pair needs no matching letter; using it requires both a matching final letter and a matching shorter prefix. For b and a*, skipping the pair fails. The atom a cannot consume b. Even though the shorter text matched, there is no way to use one more a. Return false.",example:`letter = "b"
atom = "a"
skipPair = false
shorterText = true
Output = false`,timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{}}],r={descriptionMarkdown:e,cases:t,solutions:a};export{t as cases,r as default,e as descriptionMarkdown,a as solutions};
