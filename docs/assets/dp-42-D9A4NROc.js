const e="On a row of at least two houses, compare your straight-row answers after excluding the first house and after excluding the last. Also handle a single house.\n\n**Examples**\n\n```text\nhouses = [4, 1, 4]\nOutput = 4\n```\n\n```text\nhouses = [2, 7, 9, 3, 1]\nOutput = 11\n```\n\n```text\nhouses = [5]\nOutput = 5\n```",t=[{title:"Solve any circular row",intuition:"Every legal circular selection leaves out at least one end of the linear listing. Each resulting straight row uses the familiar best-through-this-house update.",approach:"Run the straight-row computation on the two ranges that exclude one endpoint each.",hints:["Can any valid selection contain both endpoints?"],code:`function solve(houses) {
    if (houses.length === 0) {
        return 0;
    }
    if (houses.length === 1) {
        return houses[0];
    }
    function line(start, stop) {
        let older = 0;
        let newer = 0;
        for (let i = start; i < stop; i++) {
            const total = Math.max(newer, older + houses[i]);
            older = newer;
            newer = total;
        }
        return newer;
    }
    return Math.max(line(0, houses.length - 1), line(1, houses.length));
}`,pythonCode:`def solve(houses):
    if len(houses) == 0:
        return 0
    if len(houses) == 1:
        return houses[0]
    def line(start, stop):
        older = 0
        newer = 0
        for i in range(start, stop):
            total = max(newer, older + houses[i])
            older = newer
            newer = total
        return newer
    return max(line(0, len(houses) - 1), line(1, len(houses)))`,englishPseudocode:{javascript:`FUNCTION solve any circular row
    Handle an empty row or the single-house circle directly
    FUNCTION rob a straight range
        Keep the last two best totals, initially zero
        At each house, compare skipping with taking after the older total
        Roll the two totals forward and return the newest
    Solve once without the last house and once without the first
    Return the better total`,python:`FUNCTION solve any circular row
    Handle an empty row or the single-house circle directly
    FUNCTION rob a straight range
        Keep the last two best totals, initially zero
        At each house, compare skipping with taking after the older total
        Roll the two totals forward and return the newest
    Solve once without the last house and once without the first
    Return the better total`},walkthrough:`For [4, 1, 4], exclude the final house. Processing 4 then 1 yields best totals 4 and 4.
Exclude the first house. Processing 1 then 4 gives 1 and 4.
Both legal ranges give 4. Return 4.`,pythonWalkthrough:`For [4, 1, 4], exclude the final house. Processing 4 then 1 yields best totals 4 and 4.
Exclude the first house. Processing 1 then 4 gives 1 and 4.
Both legal ranges give 4. Return 4.`,explanation:"Every circular solution belongs to at least one of these linear ranges, and each range excludes the forbidden endpoint pair.",timeComplexity:"O(N + 1)",spaceComplexity:"O(1)",variables:{N:"Number of houses."},example:`houses = [4, 1, 4]
Output = 4`}],n=[{args:[[4,1,4]],want:4},{args:[[2,7,9,3,1]],want:11},{args:[[5]],want:5},{args:[[]],want:0}],o={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,o as default,e as descriptionMarkdown,t as solutions};
