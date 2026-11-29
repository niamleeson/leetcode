const e=`Define an ordinary function that reads its receiver’s score and adds bonus. Use a caller-chosen receiver carrying value as its score. Return the function result.

**Examples**

\`\`\`text
value = 4
bonus = 3
Output = 7
\`\`\`

\`\`\`text
value = 0
bonus = -1
Output = -1
\`\`\``,n=[{title:"Call a score reader with a chosen receiver",intuition:"The same function can act on different objects when the caller supplies the receiver.",approach:"Define the operation separately from the score holder and invoke the function with that holder.",hints:["Where does the score come from when the function has only a bonus argument?"],code:`function solve(value, bonus) {
    function adjusted(extra) { return this.score + extra; }
    const holder = { score: value };
    return adjusted.call(holder, bonus);
}`,pythonCode:`def solve(value, bonus):
    class Holder:
        pass
    def adjusted(self, extra):
        return self.score + extra
    holder = Holder()
    holder.score = value
    return adjusted(holder, bonus)`,englishPseudocode:{javascript:`FUNCTION call a score reader with a chosen receiver
    Define an adjustment that adds its argument to its receiver's score
    Create a holder for the supplied score
    Invoke the adjustment with that holder and the bonus
    Return the resulting score`,python:`FUNCTION call a score reader with a chosen receiver
    Define an adjustment that adds its argument to its receiver's score
    Create a holder for the supplied score
    Invoke the adjustment with that holder and the bonus
    Return the resulting score`},walkthrough:`1. A holder stores 4.
2. Invoke the adjustment with this holder and bonus 3.
3. It reads 4 from the holder and adds 3.
4. Return 7.`,pythonWalkthrough:`1. A holder stores 4.
2. Invoke the adjustment with this holder and bonus 3.
3. It reads 4 from the holder and adds 3.
4. Return 7.`,explanation:"JavaScript call supplies the receiver for this invocation. In Python the equivalent unbound function receives the instance as its first argument.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`value = 4
bonus = 3
Output = 7`}],t=[{args:[4,3],want:7},{args:[0,-1],want:-1},{args:[-2,2],want:0}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
