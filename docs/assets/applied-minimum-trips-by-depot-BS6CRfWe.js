const t=`Every trip leaves from a single depot and carries at most limit parcels. Given nonnegative parcel counts at different depots and a positive limit, return the fewest trips.

**Examples**

\`\`\`text
counts = [7, 2]
limit = 3
Output = 4
\`\`\`

\`\`\`text
counts = [0, 6]
limit = 3
Output = 2
\`\`\``,n=[{title:"Count trips when depots cannot share a load",intuition:"Each depot needs its own last partial trip. Spare capacity at one depot cannot carry parcels from another.",approach:"Start with zero trips. For each depot: Count its full trips and one extra if it has a partial load. Add this local minimum to the total. Return the total trips.",hints:["Round each depot’s trip count separately."],code:`function solve(counts, limit) {
    let total = 0;
    for (const count of counts) {
        total += Math.ceil(count / limit);
    }
    return total;
}`,pythonCode:`def solve(counts, limit):
    total = 0
    for count in counts:
        total += (count + limit - 1) // limit
    return total`,englishPseudocode:{javascript:`FUNCTION Count trips when depots cannot share a load with counts, limit
    Start with zero trips.
    For each depot:
        Count its full trips and one extra if it has a partial load.
        Add this local minimum to the total.
    Return the total trips.`,python:`FUNCTION Count trips when depots cannot share a load with counts, limit
    Start with zero trips.
    For each depot:
        Count its full trips and one extra if it has a partial load.
        Add this local minimum to the total.
    Return the total trips.`},walkthrough:`1. Depot 1 has 7 parcels: two full loads and one partial load give 3 trips.
2. Depot 2 has 2 parcels, requiring 1 trip.
3. Return 3 + 1 = 4.`,pythonWalkthrough:`1. Depot 1 has 7 parcels: two full loads and one partial load give 3 trips.
2. Depot 2 has 2 parcels, requiring 1 trip.
3. Return 3 + 1 = 4.`,explanation:"The independent minimum for every depot is necessary and can be achieved, so adding those minima gives the global minimum.",timeComplexity:"O(N)",spaceComplexity:"O(1)",variables:{N:"number of depots"},example:`counts = [7, 2]
limit = 3
Output = 4`}],a=[{args:[[7,2],3],want:4},{args:[[0,6],3],want:2},{args:[[],1],want:0}],o={descriptionMarkdown:t,solutions:n,cases:a};export{a as cases,o as default,t as descriptionMarkdown,n as solutions};
