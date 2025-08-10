// Simplified in-memory storage for Netlify Functions
// Note: In production, you'd want to use a database like Firebase, Supabase, or MongoDB

let users = new Map();
let posts = new Map();
let stories = new Map();
let likes = new Map();
let comments = new Map();

// Initialize seed data if maps are empty
function initializeSeedData() {
  if (users.size === 0) {
    const sampleUsers = [
      {
        id: "user-1",
        username: "sarah_wilson",
        displayName: "Sarah Wilson",
        bio: "📍 New York City\n✨ Lifestyle & Travel\n🌟 Living my best life\n💌 sarah.wilson@email.com",
        avatarUrl: "https://pixabay.com/get/g0e8a1f7be13531c794efbaa554a0655363db9d4f43687445481f810fd0d398d52f525c2927aeb189094053e76ab45f5c_1280.jpg",
        email: "sarah@email.com",
        postsCount: 128,
        followersCount: 2400,
        followingCount: 312,
        createdAt: new Date(),
      },
      {
        id: "user-2",
        username: "john_doe",
        displayName: "John Doe",
        bio: "Food enthusiast 🍔\nSan Francisco based\nTrying every restaurant in the city",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        email: "john@email.com",
        postsCount: 89,
        followersCount: 1200,
        followingCount: 456,
        createdAt: new Date(),
      },
      {
        id: "user-3",
        username: "emma_travel",
        displayName: "Emma Rodriguez",
        bio: "Travel blogger ✈️\nExploring the world one city at a time\nCurrently in: Europe",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        email: "emma@email.com",
        postsCount: 245,
        followersCount: 5600,
        followingCount: 890,
        createdAt: new Date(),
      },
      {
        id: "user-4",
        username: "mike_photo",
        displayName: "Mike Johnson",
        bio: "📸 Professional photographer\nLos Angeles\nAvailable for shoots",
        avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        email: "mike@email.com",
        postsCount: 156,
        followersCount: 3400,
        followingCount: 234,
        createdAt: new Date(),
      },
      {
        id: "user-5",
        username: "alex_fitness",
        displayName: "Alex Martinez",
        bio: "💪 Personal trainer\nMiami fitness enthusiast\nTransforming lives daily",
        avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        email: "alex@email.com",
        postsCount: 67,
        followersCount: 1800,
        followingCount: 123,
        createdAt: new Date(),
      },
    ];

    sampleUsers.forEach(user => users.set(user.id, user));

    const samplePosts = [
      {
        id: "post-1",
        userId: "user-1",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        caption: "Amazing sunset view from my hotel room! New York never disappoints 🌇 #sunset #nyc #travel",
        likesCount: 1234,
        commentsCount: 47,
        location: "New York, NY",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        id: "post-2",
        userId: "user-2",
        imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        caption: "Best burger in the city! 🍔 This place never fails to impress. #foodie #burger #sf",
        likesCount: 892,
        commentsCount: 23,
        location: "San Francisco, CA",
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      },
      {
        id: "post-3",
        userId: "user-3",
        imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        caption: "Paradise found! 🏝️ The water here is absolutely incredible. Can't believe this is real! #santorini #greece #paradise #travel",
        likesCount: 2567,
        commentsCount: 98,
        location: "Santorini, Greece",
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
      {
        id: "post-4",
        userId: "user-4",
        imageUrl: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        caption: "Perfect lighting for today's photoshoot ☕ Love this cozy spot downtown. #photography #coffee #workspace",
        likesCount: 456,
        commentsCount: 12,
        location: "Los Angeles, CA",
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: "post-5",
        userId: "user-5",
        imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        caption: "Early morning grind 💪 Nothing beats starting the day with a solid workout! #fitness #motivation #morning",
        likesCount: 723,
        commentsCount: 34,
        location: "Miami, FL",
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      },
    ];

    samplePosts.forEach(post => posts.set(post.id, post));

    const sampleStories = [
      {
        id: "story-1",
        userId: "user-1",
        imageUrl: "https://pixabay.com/get/g0e8a1f7be13531c794efbaa554a0655363db9d4f43687445481f810fd0d398d52f525c2927aeb189094053e76ab45f5c_1280.jpg",
        viewed: false,
        createdAt: new Date(),
      },
      {
        id: "story-2",
        userId: "user-2",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        viewed: false,
        createdAt: new Date(),
      },
      {
        id: "story-3",
        userId: "user-3",
        imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        viewed: false,
        createdAt: new Date(),
      },
    ];

    sampleStories.forEach(story => stories.set(story.id, story));
  }
}

function generateId() {
  return 'id-' + Math.random().toString(36).substr(2, 9);
}

const storage = {
  async getUserByUsername(username) {
    initializeSeedData();
    return Array.from(users.values()).find(user => user.username === username);
  },

  async getPosts() {
    initializeSeedData();
    const postsArray = Array.from(posts.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    return postsArray.map(post => ({
      ...post,
      user: users.get(post.userId),
      isLiked: false,
    }));
  },

  async getPostsByUser(userId) {
    initializeSeedData();
    const postsArray = Array.from(posts.values())
      .filter(post => post.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    return postsArray.map(post => ({
      ...post,
      user: users.get(post.userId),
      isLiked: false,
    }));
  },

  async createPost(postData) {
    initializeSeedData();
    const id = generateId();
    const post = {
      ...postData,
      id,
      likesCount: 0,
      commentsCount: 0,
      createdAt: new Date()
    };
    posts.set(id, post);
    return post;
  },

  async getStories() {
    initializeSeedData();
    const storiesArray = Array.from(stories.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    return storiesArray.map(story => ({
      ...story,
      user: users.get(story.userId),
    }));
  },

  async createStory(storyData) {
    initializeSeedData();
    const id = generateId();
    const story = {
      ...storyData,
      id,
      viewed: false,
      createdAt: new Date()
    };
    stories.set(id, story);
    return story;
  },

  async likePost(userId, postId) {
    initializeSeedData();
    const likeId = `${userId}-${postId}`;
    
    if (likes.has(likeId)) {
      return likes.get(likeId);
    }
    
    const like = {
      id: generateId(),
      userId,
      postId,
      createdAt: new Date()
    };
    
    likes.set(likeId, like);
    
    const post = posts.get(postId);
    if (post) {
      post.likesCount = (post.likesCount || 0) + 1;
      posts.set(postId, post);
    }
    
    return like;
  },

  async unlikePost(userId, postId) {
    initializeSeedData();
    const likeId = `${userId}-${postId}`;
    
    if (likes.has(likeId)) {
      likes.delete(likeId);
      
      const post = posts.get(postId);
      if (post && post.likesCount > 0) {
        post.likesCount = post.likesCount - 1;
        posts.set(postId, post);
      }
    }
  },

  async isPostLiked(userId, postId) {
    initializeSeedData();
    const likeId = `${userId}-${postId}`;
    return likes.has(likeId);
  },

  async getCommentsByPost(postId) {
    initializeSeedData();
    const commentsArray = Array.from(comments.values())
      .filter(comment => comment.postId === postId)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    
    return commentsArray.map(comment => ({
      ...comment,
      user: users.get(comment.userId),
    }));
  },

  async createComment(commentData) {
    initializeSeedData();
    const id = generateId();
    const comment = {
      ...commentData,
      id,
      createdAt: new Date()
    };
    comments.set(id, comment);
    
    const post = posts.get(commentData.postId);
    if (post) {
      post.commentsCount = (post.commentsCount || 0) + 1;
      posts.set(commentData.postId, post);
    }
    
    return comment;
  }
};

module.exports = { storage };