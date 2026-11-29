const e=`Just before time t, busy rooms are occupied. At t, ending meetings leave and starting meetings arrive. Return the number of occupied rooms after the change.

**Examples**

\`\`\`text
busy = 2
ending = 1
starting = 2
Output = 3
\`\`\`

\`\`\`text
busy = 3
ending = 3
starting = 0
Output = 0
\`\`\``,n=[{title:"Release rooms before new starts",intuition:"A room can be used again at the very moment its meeting ends.",approach:"Release rooms for all endings. Count the rooms used by all new starts and return the total.",hints:["Meeting intervals exclude their end time."],code:`function solve(busy, ending, starting) {
    return busy - ending + starting;
}`,pythonCode:`def solve(busy, ending, starting):
    return busy - ending + starting`,englishPseudocode:{javascript:`FUNCTION Release rooms before new starts
    Release rooms for all endings.
    Count the rooms used by all new starts and return the total.`,python:`FUNCTION Release rooms before new starts
    Release rooms for all endings.
    Count the rooms used by all new starts and return the total.`},walkthrough:`There are two busy rooms.
One meeting ends, freeing a room.
Two start, so three rooms are now busy.`,pythonWalkthrough:`There are two busy rooms.
One meeting ends, freeing a room.
Two start, so three rooms are now busy.`,explanation:"Processing departures first prevents a false peak when one meeting hands its room to another.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`busy = 2
ending = 1
starting = 2
Output = 3`}],t=[{args:[2,1,2],want:3},{args:[3,3,0],want:0}],s={descriptionMarkdown:e,solutions:n,cases:t};export{t as cases,s as default,e as descriptionMarkdown,n as solutions};
