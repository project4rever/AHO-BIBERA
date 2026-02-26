const db = require('../config/db');

module.exports = {
  async getProfile(id) {
    return (await db.query('SELECT id, email, bio, skills, achievements, profile_picture FROM users WHERE id=$1', [id])).rows[0];
  },
  async updateProfile(id, payload) {
    const { bio, skills, achievements, profile_picture } = payload;
    return (await db.query('UPDATE users SET bio=$1, skills=$2, achievements=$3, profile_picture=$4 WHERE id=$5 RETURNING id, bio, skills, achievements, profile_picture', [bio, skills, achievements, profile_picture, id])).rows[0];
  },
  async createPost(userId, content, mediaUrl) {
    return (await db.query('INSERT INTO posts(user_id, content, media_url) VALUES($1,$2,$3) RETURNING *', [userId, content, mediaUrl])).rows[0];
  },
  async feed(userId) {
    return (await db.query('SELECT p.* FROM posts p LEFT JOIN follows f ON f.followed_id=p.user_id WHERE f.follower_id=$1 OR p.user_id=$1 ORDER BY p.created_at DESC LIMIT 50', [userId])).rows;
  },
  async likePost(postId, userId) {
    await db.query('INSERT INTO likes(post_id, user_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [postId, userId]);
  },
  async commentPost(postId, userId, comment) {
    return (await db.query('INSERT INTO comments(post_id, user_id, comment) VALUES($1,$2,$3) RETURNING *', [postId, userId, comment])).rows[0];
  },
  async follow(followerId, followedId) { await db.query('INSERT INTO follows(follower_id, followed_id) VALUES($1,$2) ON CONFLICT DO NOTHING', [followerId, followedId]); },
  async unfollow(followerId, followedId) { await db.query('DELETE FROM follows WHERE follower_id=$1 AND followed_id=$2', [followerId, followedId]); }
};
