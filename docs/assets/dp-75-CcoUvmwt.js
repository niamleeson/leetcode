const e=`Compare the gain from buying a copy before and after collecting the gifts. Given whether the reward is available, return the number of items this purchase adds.

**Examples**

\`\`\`text
gifts = 2
is_reward_available = true
Output = 3
\`\`\`

\`\`\`text
gifts = 2
is_reward_available = false
Output = 1
\`\`\`

\`\`\`text
gifts = 0
is_reward_available = true
Output = 1
\`\`\``,t=[{title:"Price the next copy",intuition:"A paid copy always adds one item. Only a still-available first-purchase reward adds the whole bundle.",approach:"Return the paid item and add the bundle only when it is still available.",hints:["Has this type already paid out its whole reward?"],code:`function solve(gifts, isRewardAvailable) {
    if (isRewardAvailable) {
        return 1 + gifts;
    }
    return 1;
}`,pythonCode:`def solve(gifts, is_reward_available):
    if is_reward_available:
        return 1 + gifts
    return 1`,englishPseudocode:{javascript:`FUNCTION price the next copy
    If this type still has its reward, return one paid item plus all its gifts
    Otherwise return one paid item`,python:`FUNCTION price the next copy
    If this type still has its reward, return one paid item plus all its gifts
    Otherwise return one paid item`},walkthrough:`The next copy costs one purchase and its reward is still available.
Start with one paid item, then add two gifts.
Return a gain of 3 items.`,pythonWalkthrough:`The next copy costs one purchase and its reward is still available.
Start with one paid item, then add two gifts.
Return a gain of 3 items.`,explanation:"A single yes-or-no value carries all purchase history this reward rule needs.",timeComplexity:"O(1)",spaceComplexity:"O(1)",variables:{},example:`gifts = 2
is_reward_available = true
Output = 3`}],a=[{args:[2,!0],want:3},{args:[2,!1],want:1},{args:[0,!0],want:1}],i={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,i as default,e as descriptionMarkdown,t as solutions};
