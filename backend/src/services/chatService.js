const db = require('../config/db');

function buildAiSuggestions(message) {
  return {
    smartReply: `Thanks for sharing. ${message.slice(0, 70)}`,
    correctedText: message.replace(/\bi\b/g, 'I'),
    hashtags: ['#AhoBibera', '#Innovation', '#Africa'],
    moderation: /hate|violence|abuse/i.test(message) ? 'flagged' : 'clean'
  };
}

async function sendMessage({ userId, conversationId, message }) {
  const ai = buildAiSuggestions(message);
  const { rows } = await db.query(
    'INSERT INTO chat_messages(user_id, conversation_id, message, ai_reply, moderation_status) VALUES($1,$2,$3,$4,$5) RETURNING *',
    [userId, conversationId, message, ai.smartReply, ai.moderation]
  );
  return { ...rows[0], ai };
}

async function history({ userId, conversationId }) {
  const { rows } = await db.query('SELECT * FROM chat_messages WHERE user_id=$1 OR conversation_id=$2 ORDER BY created_at DESC LIMIT 100', [userId, conversationId]);
  return rows;
}

async function moderate({ userId, messageId, reason }) {
  await db.query('INSERT INTO moderation_queue(user_id, message_id, reason, status) VALUES($1,$2,$3,$4)', [userId, messageId, reason, 'PENDING']);
  return { queued: true };
}

module.exports = { sendMessage, history, moderate, buildAiSuggestions };
