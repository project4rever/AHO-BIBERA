const db = require('../config/db');

module.exports = {
  async dashboard(orgId) {
    const users = await db.query('SELECT count(*)::int AS count FROM enterprise_users WHERE org_id=$1', [orgId]);
    const flagged = await db.query('SELECT count(*)::int AS count FROM moderation_queue WHERE status=$1', ['PENDING']);
    return { users: users.rows[0].count, flaggedItems: flagged.rows[0].count, engagementScore: 78 };
  },
  async addUser(orgId, userId, role) {
    await db.query('INSERT INTO enterprise_users(org_id, user_id, role) VALUES($1,$2,$3)', [orgId, userId, role]);
  },
  async removeUser(orgId, userId) {
    await db.query('DELETE FROM enterprise_users WHERE org_id=$1 AND user_id=$2', [orgId, userId]);
  },
  async reports(orgId) {
    return [{ orgId, format: 'csv', generatedAt: new Date().toISOString(), url: `/reports/${orgId}.csv` }];
  }
};
