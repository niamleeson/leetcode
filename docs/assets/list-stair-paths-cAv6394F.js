const t=`Climb a staircase of n stairs using moves of one or two stairs. Return every sequence of moves that reaches the top exactly. Explore the one-stair move first. For this exercise, n is 0, 1, or 2. At zero stairs there is one route with no moves.

**Examples**

\`\`\`text
n = 2  →  [[1, 1], [2]]
n = 1  →  [[1]]
n = 0  →  [[]]
\`\`\``,e=[{title:"List the routes with depth-first search",code:`function stairPaths(n) {
    const routes = [];
    const path = [];

    function visit(left) {
        if (left === 0) {
            routes.push([...path]);
            return;
        }
        for (const step of [1, 2]) {
            if (step <= left) {
                path.push(step);
                visit(left - step);
                path.pop();
            }
        }
    }

    visit(n);
    return routes;
}`,pythonCode:`def stair_paths(n):
    routes = []
    path = []

    def visit(left):
        if left == 0:
            routes.append(path.copy())
            return
        for step in [1, 2]:
            if step <= left:
                path.append(step)
                visit(left - step)
                path.pop()

    visit(n)
    return routes`,englishPseudocode:{javascript:`FUNCTION list stair paths with n stairs
    Start an empty list of routes
    Start an empty path

    FUNCTION visit with left stairs remaining
        If left is zero:
            Save a separate copy of the path in routes
            Return to the caller
        For each step size, first one and then two:
            If the step fits in the remaining distance:
                Add the step to the end of the path
                Visit the distance left after taking that step
                Remove the last step from the path

    Visit the starting distance n
    Return all saved routes`,python:`FUNCTION list stair paths with n stairs
    Start an empty list of routes
    Start an empty path

    FUNCTION visit with left stairs remaining
        If left is zero:
            Save a separate copy of the path in routes
            Return to the caller
        For each step size, first one and then two:
            If the step fits in the remaining distance:
                Add the step to the end of the path
                Visit the distance left after taking that step
                Remove the last step from the path

    Visit the starting distance n
    Return all saved routes`},intuition:"A choice gives you a smaller staircase. Finish the routes that start with one step, then try the routes that start with two.",approach:"Keep the moves already taken in path. At the top, save a copy. After each child returns, remove the move so the next choice starts from the same path.",hints:["If you switch from exploring [1, 1] to exploring [2], which old moves must be removed?"],explanation:"Saving a copy keeps a finished route intact while the working path changes. The fit check prevents overshooting, and taking a step always reduces the remaining distance.",walkthrough:`Start routes = [], path = []. Visit 2.
    Step 1 fits. Add 1: path = [1]. Visit 1.
        Step 1 fits. Add 1: path = [1, 1]. Visit 0.
            Save a copy: routes = [[1, 1]]. Return.
        Remove the last 1: path = [1]. Step 2 does not fit. Return.
    Remove the first 1: path = [].
    Step 2 fits. Add 2: path = [2]. Visit 0.
        Save a copy: routes = [[1, 1], [2]]. Return.
    Remove 2: path = []. Both moves have been tried. Return.
Return [[1, 1], [2]].`,pythonWalkthrough:`Start routes = [], path = []. Visit 2.
    Step 1 fits. Add 1: path = [1]. Visit 1.
        Step 1 fits. Add 1: path = [1, 1]. Visit 0.
            Save a copy: routes = [[1, 1]]. Return.
        Remove the last 1: path = [1]. Step 2 does not fit. Return.
    Remove the first 1: path = [].
    Step 2 fits. Add 2: path = [2]. Visit 0.
        Save a copy: routes = [[1, 1], [2]]. Return.
    Remove 2: path = []. Both moves have been tried. Return.
Return [[1, 1], [2]].`,timeComplexity:"O((N + 1) × R)",spaceComplexity:"O(N + 1) working space plus O((N + 1) × R) output",variables:{N:"N is the number of stairs to climb.",R:"R is the number of finished routes."},timeComplexityBreakdown:{variables:"N is the number of stairs to climb. R is the number of finished routes.",phases:[{label:"Explore paths and copy each complete route",cost:"O((N + 1) × R)"}],simplifications:["O((N + 1) × R)"],note:"This bound describes how the same code scales to longer stairs. Each route has at most N moves, and at most N + 1 calls can be active at once."},example:`n = 2  →  [[1, 1], [2]]
n = 1  →  [[1]]
n = 0  →  [[]]`}],n={descriptionMarkdown:t,solutions:e};export{n as default,t as descriptionMarkdown,e as solutions};
