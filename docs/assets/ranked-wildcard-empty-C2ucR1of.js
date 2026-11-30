const t=`A pattern uses letters, question marks that consume one letter, and stars that consume any number. Decide whether it matches empty text.

**Examples**

~~~text
pattern = "**"
Output = true
~~~

~~~text
pattern = "*?"
Output = false
~~~`,e=[{args:["**"],want:!0},{args:["*?"],want:!1},{args:[""],want:!0}],n=[{title:"Match a wildcard pattern to empty text",intuition:"Only a star can disappear without consuming a character.",approach:`Inspect each pattern symbol
    If it needs a character, return false
Return true after every symbol disappears`,hints:["What happens if even one literal or question mark is present?"],code:`function solve(pattern) {
    for (const token of pattern) {
        if (token !== '*') return false;
    }
    return true;
}`,pythonCode:`def solve(pattern):
    for token in pattern:
        if token != '*':
            return False
    return True`,englishPseudocode:{javascript:`FUNCTION match a wildcard pattern to empty text
    Inspect each pattern symbol
        If it needs a character, return false
    Return true after every symbol disappears`,python:`FUNCTION match a wildcard pattern to empty text
    Inspect each pattern symbol
        If it needs a character, return false
    Return true after every symbol disappears`},walkthrough:"For **, the first star consumes nothing and leaves empty text. The second does the same. Both inputs are exhausted, so return true.",pythonWalkthrough:"For **, the first star consumes nothing and leaves empty text. The second does the same. Both inputs are exhausted, so return true.",explanation:"Only a star can disappear without consuming a character. For **, the first star consumes nothing and leaves empty text. The second does the same. Both inputs are exhausted, so return true.",example:`pattern = "**"
Output = true`,timeComplexity:"O(P)",spaceComplexity:"O(1)",variables:{P:"number of pattern symbols"}}],a={descriptionMarkdown:t,cases:e,solutions:n};export{e as cases,a as default,t as descriptionMarkdown,n as solutions};
