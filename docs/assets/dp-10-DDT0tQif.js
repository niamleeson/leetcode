const e="On two stairs, also allow a two-stair move. Write the two routes and circle the first move of each.\n\n**Examples**\n\n```text\nallow_double = true\nOutput = [[1, 1], [2]]\n```\n\n```text\nallow_double = false\nOutput = [[1, 1]]\n```",t=[{title:"Find one new route by hand",intuition:"On a two-stair climb, a first step of one leaves exactly one step; a first step of two finishes immediately. The first number in each route identifies its branch.",approach:"Write the route through the middle stair, then check whether jumping directly to the top is allowed.",hints:["What can the first move be on a climb of exactly two stairs?"],code:`function solve(allowDouble) {
    const routes = [[1, 1]];
    if (allowDouble) {
        routes.push([2]);
    }
    return routes;
}`,pythonCode:`def solve(allow_double):
    routes = [[1, 1]]
    if allow_double:
        routes.append([2])
    return routes`,englishPseudocode:{javascript:`FUNCTION find one new route by hand
    Start with the two single steps as one finished route
    If a double step is allowed:
        Include the direct route
    Return the routes`,python:`FUNCTION find one new route by hand
    Start with the two single steps as one finished route
    If a double step is allowed:
        Include the direct route
    Return the routes`},walkthrough:`Two single steps give [1, 1]. Its first move is 1.
Double steps are allowed, so add [2]. Its first move is 2.
Return [[1, 1], [2]].`,pythonWalkthrough:`Two single steps give [1, 1]. Its first move is 1.
Double steps are allowed, so add [2]. Its first move is 2.
Return [[1, 1], [2]].`,explanation:"The two routes differ immediately in their first moves, so they count separately.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`allow_double = true
Output = [[1, 1], [2]]`}],o=[{args:[!0],want:[[1,1],[2]]},{args:[!1],want:[[1,1]]}],n={descriptionMarkdown:e,solutions:t,cases:o};export{o as cases,n as default,e as descriptionMarkdown,t as solutions};
