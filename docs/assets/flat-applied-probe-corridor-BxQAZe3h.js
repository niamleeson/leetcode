const t=`The judge places a robot on an open tile of a one-dimensional corridor. Its move function tries one step left or right and reports success, leaving the robot in place on failure. Use only that interface to count reachable tiles and return the robot to its start. The local harness takes a string with o for open and # for walls and returns [count, final position].

**Examples**

\`\`\`text
tiles = "#ooo#o"
start = 2
Output = [3, 2]
\`\`\`

\`\`\`text
tiles = "o"
start = 0
Output = [1, 0]
\`\`\``,e=[{title:"Explore both sides of an unknown corridor",intuition:"Count successful outward moves and reverse them before exploring the other branch.",approach:"The local judge moves only onto an open neighboring tile. EXPLORE using the move callback. Count the starting tile. Try each of the two directions from that same start. Count successful outward steps until the first blocked move. Undo exactly the successful steps before trying the other side. Return the reachable count. Report the count and the judge’s final position.",hints:["Count successful outward moves and reverse them before exploring the other branch."],code:`function solve(tiles, start) {
    let pos = start;
    function move(step) {
        if (tiles[pos + step] !== "o") return false;
        pos += step;
        return true;
    }
    function explore(tryMove) {
        let count = 1;
        for (const step of [-1, 1]) {
            let distance = 0;
            while (tryMove(step)) {
                distance++;
                count++;
            }
            while (distance > 0) {
                tryMove(-step);
                distance--;
            }
        }
        return count;
    }
    return [explore(move), pos];
}`,pythonCode:`def solve(tiles, start):
    pos = start
    def move(step):
        nonlocal pos
        if not 0 <= pos + step < len(tiles) or tiles[pos + step] != "o":
            return False
        pos += step
        return True
    def explore(try_move):
        count = 1
        for step in (-1, 1):
            distance = 0
            while try_move(step):
                distance += 1
                count += 1
            while distance:
                try_move(-step)
                distance -= 1
        return count
    return [explore(move), pos]`,englishPseudocode:{javascript:`FUNCTION Explore both sides of an unknown corridor
    The local judge moves only onto an open neighboring tile.
    EXPLORE using the move callback.
        Count the starting tile.
        Try each of the two directions from that same start.
            Count successful outward steps until the first blocked move.
            Undo exactly the successful steps before trying the other side.
        Return the reachable count.
    Report the count and the judge’s final position.`,python:`FUNCTION Explore both sides of an unknown corridor
    The local judge moves only onto an open neighboring tile.
    EXPLORE using the move callback.
        Count the starting tile.
        Try each of the two directions from that same start.
            Count successful outward steps until the first blocked move.
            Undo exactly the successful steps before trying the other side.
        Return the reachable count.
    Report the count and the judge’s final position.`},walkthrough:`1. In #ooo#o start at position 2. Move left to 1 and hit the wall at 0, then return to 2.
2. Move right to 3 and hit the wall at 4, then return to 2.
3. Three tiles were reachable. Report [3,2].`,pythonWalkthrough:`1. In #ooo#o start at position 2. Move left to 1 and hit the wall at 0, then return to 2.
2. Move right to 3 and hit the wall at 4, then return to 2.
3. Three tiles were reachable. Report [3,2].`,explanation:"The two sides of a corridor are disjoint except at the start. Retracing only successful moves lands the robot exactly at its starting tile.",timeComplexity:"O(K) moves",spaceComplexity:"O(1)",variables:{K:"number of reachable tiles"},example:`tiles = "#ooo#o"
start = 2
Output = [3, 2]`}],n=[{args:["#ooo#o",2],want:[3,2]},{args:["o",0],want:[1,0]},{args:["o",0],want:[1,0]},{args:["#o",1],want:[1,1]}],o={descriptionMarkdown:t,solutions:e,cases:n};export{n as cases,o as default,t as descriptionMarkdown,e as solutions};
