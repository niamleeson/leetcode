const e=`Temperatures are recorded in order. Earlier and today are valid indices with earlier < today, and the earlier day is still waiting. Return [earlier,days waited] if today is strictly warmer or null if it is not.

**Examples**

\`\`\`text
temps = [70, 69, 72]
earlier = 0
today = 2
Output = [0, 2]
\`\`\`

\`\`\`text
temps = [70, 70]
earlier = 0
today = 1
Output = null
\`\`\``,t=[{title:"Write a wait time for one earlier day",intuition:"The answer belongs to the day that started waiting. Saving its index supplies both the destination and the waiting distance.",approach:"Compare the two readings but compute the delay from their indices.",hints:["An equal temperature does not end the wait."],code:`function solve(temps, earlier, today) {
    if (temps[today] <= temps[earlier]) {
        return null;
    }
    return [earlier, today - earlier];
}`,pythonCode:`def solve(temps, earlier, today):
    if temps[today] <= temps[earlier]:
        return None
    return [earlier,today-earlier]`,englishPseudocode:{javascript:`FUNCTION resolve one recorded day
    Read the temperatures at the stored earlier index and today’s index
    If today is no warmer, leave the earlier day unresolved
    Otherwise return the earlier day’s position and the elapsed days`,python:`FUNCTION resolve one recorded day
    Read the temperatures at the stored earlier index and today’s index
    If today is no warmer, leave the earlier day unresolved
    Otherwise return the earlier day’s position and the elapsed days`},walkthrough:`1. Temperatures [70,69,72] have day 0 still waiting at day 2.
2. Today’s 72 is warmer than day 0’s 70, after two days.
3. Return [0,2]. The wait is written under the earlier index.`,pythonWalkthrough:`1. Temperatures [70,69,72] have day 0 still waiting at day 2.
2. Today’s 72 is warmer than day 0’s 70, after two days.
3. Return [0,2]. The wait is written under the earlier index.`,explanation:"A stack of unresolved indices lets a single warm day perform this same update for several earlier days.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`temps = [70, 69, 72]
earlier = 0
today = 2
Output = [0, 2]`}],a=[{args:[[70,69,72],0,2],want:[0,2]},{args:[[70,70],0,1],want:null}],r={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,r as default,e as descriptionMarkdown,t as solutions};
