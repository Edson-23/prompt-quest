export const promptingMissions = game => game.missions.filter(mission => mission.level <= 3);
export const isPromptingComplete = game => promptingMissions(game).every(mission => game.state.completed.has(mission.id));
