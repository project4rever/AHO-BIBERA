const tiers = new Map();

module.exports = {
  subscribe(userId, tier = 'premium') { tiers.set(userId, tier); return { userId, tier, status: 'active' }; },
  status(userId) { return { userId, tier: tiers.get(userId) || 'free' }; },
  cancel(userId) { tiers.set(userId, 'free'); return { userId, tier: 'free', status: 'cancelled' }; },
  canUseFeature(userId, feature) {
    const tier = tiers.get(userId) || 'free';
    const premiumOnly = ['advancedGrammar', 'proHashtags', 'enterpriseInsights'];
    return !premiumOnly.includes(feature) || tier !== 'free';
  }
};
