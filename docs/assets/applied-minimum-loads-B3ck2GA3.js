const t=`Each trip can carry at most limit identical parcels. Given a nonnegative number of parcels and a positive limit, return the fewest trips needed.

**Examples**

\`\`\`text
parcels = 7
limit = 3
Output = 3
\`\`\`

\`\`\`text
parcels = 6
limit = 3
Output = 2
\`\`\``,e=[{title:"Count the minimum trips for one delivery",intuition:"Full loads cover as much work as possible. Any nonempty remainder still needs one entire trip.",approach:"Count the full loads that fit into the parcel total. If parcels remain, add one last trip. Return the trip count.",hints:["When is an extra trip required?"],code:`function solve(parcels, limit) {
    const full = Math.floor(parcels / limit);
    if (parcels % limit !== 0) return full + 1;
    return full;
}`,pythonCode:`def solve(parcels, limit):
    full, remaining = divmod(parcels, limit)
    if remaining:
        return full + 1
    return full`,englishPseudocode:{javascript:`FUNCTION Count the minimum trips for one delivery with parcels, limit
    Count the full loads that fit into the parcel total.
    If parcels remain, add one last trip.
    Return the trip count.`,python:`FUNCTION Count the minimum trips for one delivery with parcels, limit
    Count the full loads that fit into the parcel total.
    If parcels remain, add one last trip.
    Return the trip count.`},walkthrough:`1. Two full trips carry 6 of the 7 parcels.
2. One parcel remains. It requires one more trip. Return 3.`,pythonWalkthrough:`1. Two full trips carry 6 of the 7 parcels.
2. One parcel remains. It requires one more trip. Return 3.`,explanation:"No trip carries more than the limit, and filling each trip attains the resulting lower bound.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`parcels = 7
limit = 3
Output = 3`}],n=[{args:[7,3],want:3},{args:[6,3],want:2},{args:[0,4],want:0}],i={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,i as default,t as descriptionMarkdown,e as solutions};
