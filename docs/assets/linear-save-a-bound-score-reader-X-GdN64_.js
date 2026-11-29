const e=`Bind an adjustment function to a holder with score value. Call the saved function once per bonus and return the answers. The adjustment reads the stored score without changing it.

**Examples**

\`\`\`text
value = 5
bonuses = [2, -1]
Output = [7, 4]
\`\`\`

\`\`\`text
value = 9
bonuses = []
Output = []
\`\`\``,n=[{title:"Save a bound score reader",intuition:"Binding remembers the receiver for later calls, so the caller only supplies the remaining arguments.",approach:"Create one holder. Bind the score-adjustment function to it once, then call the bound function for each bonus.",hints:["Do later callers need to provide the holder again?"],code:`function solve(value, bonuses) {
    function adjusted(extra) { return this.score + extra; }
    const holder = { score: value };
    const read = adjusted.bind(holder);
    return bonuses.map(bonus => read(bonus));
}`,pythonCode:`def solve(value, bonuses):
    class Holder:
        pass
    def adjusted(self, extra):
        return self.score + extra
    holder = Holder()
    holder.score = value
    read = adjusted.__get__(holder, Holder)
    return [read(bonus) for bonus in bonuses]`,englishPseudocode:{javascript:`FUNCTION save a bound score reader
    Define an adjustment that reads a score from its receiver
    Create a holder and bind the adjustment to it
    For each bonus, call the saved adjustment with that bonus alone
    Return the answers in order`,python:`FUNCTION save a bound score reader
    Define an adjustment that reads a score from its receiver
    Create a holder and bind the adjustment to it
    For each bonus, call the saved adjustment with that bonus alone
    Return the answers in order`},walkthrough:`1. Bind the reader to score 5.
2. For bonuses [2, -1], the first call reads 5 and returns 7.
3. The second still reads 5 and returns 4.
4. Return [7, 4].`,pythonWalkthrough:`1. Bind the reader to score 5.
2. For bonuses [2, -1], the first call reads 5 and returns 7.
3. The second still reads 5 and returns 4.
4. Return [7, 4].`,explanation:"JavaScript bind and Python’s bound-method lookup both retain a receiver across future invocations.",timeComplexity:"O(N)",spaceComplexity:"O(N)",variables:{N:"number of bonuses, including the returned answers in space"},example:`value = 5
bonuses = [2, -1]
Output = [7, 4]`}],t=[{args:[5,[2,-1]],want:[7,4]},{args:[9,[]],want:[]},{args:[0,[0,1]],want:[0,1]}],r={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,r as default,e as descriptionMarkdown,n as solutions};
