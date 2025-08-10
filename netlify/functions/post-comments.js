const { storage } = require('./shared-storage');

exports.handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers };
  }

  try {
    const pathSegments = event.path.split('/');
    const postId = pathSegments[pathSegments.length - 2]; // Extract postId from path

    if (event.httpMethod === 'GET') {
      const comments = await storage.getCommentsByPost(postId);
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(comments),
      };
    }

    if (event.httpMethod === 'POST') {
      const commentData = { ...JSON.parse(event.body), postId };
      const comment = await storage.createComment(commentData);
      return {
        statusCode: 201,
        headers,
        body: JSON.stringify(comment),
      };
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};