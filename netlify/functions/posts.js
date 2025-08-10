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
    if (event.httpMethod === 'GET') {
      const posts = await storage.getPosts();
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(posts),
      };
    }

    if (event.httpMethod === 'POST') {
      const postData = JSON.parse(event.body);
      const post = await storage.createPost(postData);
      return {
        statusCode: 201,
        headers,
        body: JSON.stringify(post),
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