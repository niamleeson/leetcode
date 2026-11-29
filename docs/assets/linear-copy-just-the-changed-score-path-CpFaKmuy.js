const e=`state is a JSON object with a player record containing score and an object called settings. Change the nested player score to value without mutating the original. Return [old score, new score, settings shared]. The last entry checks whether both states still refer to the same settings object.

**Examples**

\`\`\`text
state = {"player": {"score": 2}, "settings": {}}
value = 5
Output = [2, 5, true]
\`\`\`

\`\`\`text
state = {"player": {"score": 0, "id": 2}, "settings": {}}
value = -1
Output = [0, -1, true]
\`\`\``,t=[{title:"Copy just the changed score path",intuition:"A nested update needs new containers along the changed path. An untouched sibling can remain shared.",approach:"Copy the player and change its score. Copy the outer state with that replacement player. Compare both scores and test whether the settings reference stayed identical.",hints:["Why could writing through a shallow copy of the outer state still change the original player?"],code:`function solve(state, value) {
    const player = { ...state.player, score: value };
    const updated = { ...state, player };
    return [state.player.score, updated.player.score, state.settings === updated.settings];
}`,pythonCode:`def solve(state, value):
    player = {**state['player'], 'score': value}
    updated = {**state, 'player': player}
    return [state['player']['score'], updated['player']['score'], state['settings'] is updated['settings']]`,englishPseudocode:{javascript:`FUNCTION copy just the changed score path
    Make a replacement player with the new score
    Make a replacement state which points to that player
    Read the original score and the replacement score
    Report both, together with whether the unchanged settings are still shared`,python:`FUNCTION copy just the changed score path
    Make a replacement player with the new score
    Make a replacement state which points to that player
    Read the original score and the replacement score
    Report both, together with whether the unchanged settings are still shared`},walkthrough:`1. Given player score 2 and settings {}, copy the player and set score 5.
2. Copy the state and install that player.
3. The old player still reads 2, the new one reads 5, and both settings references point to the original object.
4. Return [2, 5, true].`,pythonWalkthrough:`1. Given player score 2 and settings {}, copy the player and set score 5.
2. Copy the state and install that player.
3. The old player still reads 2, the new one reads 5, and both settings references point to the original object.
4. Return [2, 5, true].`,explanation:"Only the containers that lead to the changed value need copying. Sharing the settings object keeps this small update from copying unrelated state.",timeComplexity:"O(F + P)",spaceComplexity:"O(F + P)",variables:{F:"number of fields on the state",P:"number of fields on the player"},example:`state = {"player": {"score": 2}, "settings": {}}
value = 5
Output = [2, 5, true]`}],a=[{args:[{player:{score:2},settings:{}},5],want:[2,5,!0]},{args:[{player:{score:0,id:2},settings:{}},-1],want:[0,-1,!0]},{args:[{player:{score:3},settings:{flag:!1}},3],want:[3,3,!0]}],n={descriptionMarkdown:e,solutions:t,cases:a};export{a as cases,n as default,e as descriptionMarkdown,t as solutions};
