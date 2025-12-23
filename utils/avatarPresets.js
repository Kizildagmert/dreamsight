export const AVATAR_PRESETS = [
    { id: 'moon', icon: 'moon', color: '#B8A4E8', name: 'Lunar Dreamer' },
    { id: 'star', icon: 'star', color: '#FFD700', name: 'Stellar Voyager' },
    { id: 'sparkles', icon: 'sparkles', color: '#FF9F43', name: 'Mystic Spark' },
    { id: 'eye', icon: 'eye', color: '#5EE8DF', name: 'Third Eye' },
    { id: 'crown', icon: 'crown', color: '#FFE500', name: 'Dream Monarch' },
    { id: 'diamond', icon: 'diamond', color: '#9D50BB', name: 'Crystal Seer' },
    { id: 'zap', icon: 'zap', color: '#5B9FED', name: 'Lightning Mind' },
    { id: 'flame', icon: 'flame', color: '#E85D75', name: 'Phoenix Soul' },
];

export const getAvatarPreset = (id) => {
    return AVATAR_PRESETS.find(preset => preset.id === id) || AVATAR_PRESETS[0];
};
