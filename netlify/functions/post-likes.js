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

    if (event.httpMethod === 'POST') {
      const { userId } = JSON.parse(event.body);
      if (!userId) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'User ID is required' }),
        };
      }

      const isLiked = await storage.isPostLiked(userId, postId);

      if (isLiked) {
        await storage.unlikePost(userId, postId);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ liked: false }),
        };
      } else {
        await storage.likePost(userId, postId);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ liked: true }),
        };
      }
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