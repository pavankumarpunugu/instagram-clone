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
      const stories = await storage.getStories();
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(stories),
      };
    }

    if (event.httpMethod === 'POST') {
      const storyData = JSON.parse(event.body);
      const story = await storage.createStory(storyData);
      return {
        statusCode: 201,
        headers,
        body: JSON.stringify(story),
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