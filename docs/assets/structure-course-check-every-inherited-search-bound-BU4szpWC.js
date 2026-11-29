const e="A binary tree is either null or [value, left subtree, right subtree]. Return whether all keys strictly satisfy the binary-search-tree ordering throughout the tree. Empty trees qualify.\n\n**Examples**\n\n```text\ntree = [4, [2, null, [3, null, null]], [7, null, null]]\nOutput = true\n```\n\n```text\ntree = null\nOutput = true\n```",t=[{title:"Check every inherited search bound",intuition:"Every ancestor constrains which keys may appear farther down a branch.",approach:"Pass the full permitted range into both child checks.",hints:["Could a node satisfy its parent’s comparison while breaking an earlier comparison?"],code:`function solve(tree) {
    function fits(node, low, high) {
        if (node === null) return true;
        const [key, left, right] = node;
        if (key <= low || key >= high) return false;
        return fits(left, low, key) && fits(right, key, high);
    }
    return fits(tree, -Infinity, Infinity);
}`,pythonCode:`def solve(tree):
    def fits(node, low, high):
        if node is None:
            return True
        key, left, right = node
        if not low < key < high:
            return False
        return fits(left, low, key) and fits(right, key, high)
    return fits(tree, float("-inf"), float("inf"))`,englishPseudocode:{javascript:`FUNCTION check every inherited search bound
    FUNCTION test a branch between two strict limits:
        An empty branch fits
        Reject a key outside the limits or equal to either one
        Narrow the upper limit on the left and the lower limit on the right
        Require both branches to fit
    Test the root with open-ended limits`,python:`FUNCTION check every inherited search bound
    FUNCTION test a branch between two strict limits:
        An empty branch fits
        Reject a key outside the limits or equal to either one
        Narrow the upper limit on the left and the lower limit on the right
        Require both branches to fit
    Test the root with open-ended limits`},walkthrough:"Key 4 fits without limits. Left key 2 is below 4; its right key 3 lies between 2 and 4. Right key 7 is above 4. All other branches are empty. Return true.",pythonWalkthrough:"Key 4 fits without limits. Left key 2 is below 4; its right key 3 lies between 2 and 4. Right key 7 is above 4. All other branches are empty. Return true.",explanation:"Each child inherits every range restriction from its ancestors.",timeComplexity:"O(N)",spaceComplexity:"O(H)",variables:{N:"number of nodes",H:"number of nodes on the longest root-to-leaf path"},example:`tree = [4, [2, null, [3, null, null]], [7, null, null]]
Output = true`}],n=[{args:[[4,[2,null,[3,null,null]],[7,null,null]]],want:!0},{args:[null],want:!0}],r={descriptionMarkdown:e,solutions:t,cases:n};export{n as cases,r as default,e as descriptionMarkdown,t as solutions};
