const e=`A viewer has a set of distinct followed author IDs. If unfollow is present, remove that follow. Return eligible timeline IDs in this order: the viewer first, then still-followed authors in their original order. Include the viewer exactly once, even when unfollow names the viewer. IDs are integers; null means no unfollow.

**Examples**

\`\`\`text
viewer = 4
follows = [8, 4, 2]
unfollow = 8
Output = [4, 2]
\`\`\`

\`\`\`text
viewer = 7
follows = []
unfollow = null
Output = [7]
\`\`\``,o=[{title:"Choose the authors of a feed",intuition:"A user’s own posts are always visible. Removing a follow removes a source from that viewer’s feed without deleting the underlying posts.",approach:"Seed the result with the viewer, then add the permitted followees in order.",hints:["Does unfollowing an author change that author’s stored posts?"],code:`function solve(viewer, follows, unfollow) {
    const authors = [viewer];
    for (const id of follows) {
        if (id !== viewer && id !== unfollow) authors.push(id);
    }
    return authors;
}`,pythonCode:`def solve(viewer, follows, unfollow):
    authors = [viewer]
    for author in follows:
        if author != viewer and author != unfollow:
            authors.append(author)
    return authors`,englishPseudocode:{javascript:`FUNCTION choose the authors of a feed
    Include the viewer as a timeline source
    For each followed author:
        Skip the viewer and any author just unfollowed
        Keep every other source
    Return the eligible authors`,python:`FUNCTION choose the authors of a feed
    Include the viewer as a timeline source
    For each followed author:
        Skip the viewer and any author just unfollowed
        Keep every other source
    Return the eligible authors`},walkthrough:`1. Viewer 4 follows [8,4,2] and unfollows 8.
2. Start with 4. Drop 8, skip the duplicate 4, and keep 2.
3. Return [4,2].`,pythonWalkthrough:`1. Viewer 4 follows [8,4,2] and unfollows 8.
2. Start with 4. Drop 8, skip the duplicate 4, and keep 2.
3. Return [4,2].`,explanation:"After choosing these authors, enqueue only the newest post of each nonempty timeline. The existing winning-feed exercise handles the merge.",timeComplexity:"O(F)",spaceComplexity:"O(F + 1)",variables:{F:"number of followed IDs supplied"},example:`viewer = 4
follows = [8, 4, 2]
unfollow = 8
Output = [4, 2]`}],n=[{args:[4,[8,4,2],8],want:[4,2]},{args:[7,[],null],want:[7]},{args:[3,[3,5],3],want:[3,5]}],t={descriptionMarkdown:e,solutions:o,cases:n};export{n as cases,t as default,e as descriptionMarkdown,o as solutions};
