import { 
  type User, 
  type InsertUser, 
  type Post, 
  type InsertPost,
  type Story,
  type InsertStory,
  type Like,
  type InsertLike,
  type Comment,
  type InsertComment,
  type PostWithUser,
  type StoryWithUser,
  type CommentWithUser
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Posts
  getPosts(): Promise<PostWithUser[]>;
  getPost(id: string): Promise<PostWithUser | undefined>;
  getPostsByUser(userId: string): Promise<PostWithUser[]>;
  createPost(post: InsertPost): Promise<Post>;
  
  // Stories
  getStories(): Promise<StoryWithUser[]>;
  createStory(story: InsertStory): Promise<Story>;
  
  // Likes
  likePost(userId: string, postId: string): Promise<Like>;
  unlikePost(userId: string, postId: string): Promise<void>;
  isPostLiked(userId: string, postId: string): Promise<boolean>;
  
  // Comments
  getCommentsByPost(postId: string): Promise<CommentWithUser[]>;
  createComment(comment: InsertComment): Promise<Comment>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private posts: Map<string, Post>;
  private stories: Map<string, Story>;
  private likes: Map<string, Like>;
  private comments: Map<string, Comment>;

  constructor() {
    this.users = new Map();
    this.posts = new Map();
    this.stories = new Map();
    this.likes = new Map();
    this.comments = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Create sample users
    const users = [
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

    users.forEach(user => this.users.set(user.id, user));

    // Create sample posts
    const posts = [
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
      {
        id: "post-6",
        userId: "user-1",
        imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        caption: "Spring has finally arrived! 🌸 These cherry blossoms are absolutely gorgeous. Nature never ceases to amaze me. #spring #flowers #nature",
        likesCount: 1456,
        commentsCount: 67,
        location: "Central Park, NY",
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        id: "post-7",
        userId: "user-3",
        imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        caption: "Café culture at its finest ☕ Nothing beats people watching from a Parisian sidewalk café. The croissants here are life! #paris #cafe #travel",
        likesCount: 3102,
        commentsCount: 124,
        location: "Paris, France",
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
      {
        id: "post-8",
        userId: "user-4",
        imageUrl: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        caption: "Golden hour magic 🌅 The light was absolutely perfect for this shoot. California sunsets never get old! #goldenhour #beach #photography",
        likesCount: 1987,
        commentsCount: 89,
        location: "Venice Beach, CA",
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      },
    ];

    posts.forEach(post => this.posts.set(post.id, post));

    // Create sample stories
    const stories = [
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
      {
        id: "story-4",
        userId: "user-4",
        imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        viewed: false,
        createdAt: new Date(),
      },
      {
        id: "story-5",
        userId: "user-5",
        imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        viewed: false,
        createdAt: new Date(),
      },
    ];

    stories.forEach(story => this.stories.set(story.id, story));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      postsCount: 0,
      followersCount: 0,
      followingCount: 0,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async getPosts(): Promise<PostWithUser[]> {
    const posts = Array.from(this.posts.values())
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
    
    return posts.map(post => ({
      ...post,
      user: this.users.get(post.userId)!,
      isLiked: false, // Default to false for simplicity
    }));
  }

  async getPost(id: string): Promise<PostWithUser | undefined> {
    const post = this.posts.get(id);
    if (!post) return undefined;
    
    return {
      ...post,
      user: this.users.get(post.userId)!,
      isLiked: false,
    };
  }

  async getPostsByUser(userId: string): Promise<PostWithUser[]> {
    const posts = Array.from(this.posts.values())
      .filter(post => post.userId === userId)
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
    
    return posts.map(post => ({
      ...post,
      user: this.users.get(post.userId)!,
      isLiked: false,
    }));
  }

  async createPost(insertPost: InsertPost): Promise<Post> {
    const id = randomUUID();
    const post: Post = {
      ...insertPost,
      id,
      likesCount: 0,
      commentsCount: 0,
      createdAt: new Date()
    };
    this.posts.set(id, post);
    return post;
  }

  async getStories(): Promise<StoryWithUser[]> {
    const stories = Array.from(this.stories.values())
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime());
    
    return stories.map(story => ({
      ...story,
      user: this.users.get(story.userId)!,
    }));
  }

  async createStory(insertStory: InsertStory): Promise<Story> {
    const id = randomUUID();
    const story: Story = {
      ...insertStory,
      id,
      viewed: false,
      createdAt: new Date()
    };
    this.stories.set(id, story);
    return story;
  }

  async likePost(userId: string, postId: string): Promise<Like> {
    const likeId = `${userId}-${postId}`;
    
    if (this.likes.has(likeId)) {
      return this.likes.get(likeId)!;
    }
    
    const like: Like = {
      id: randomUUID(),
      userId,
      postId,
      createdAt: new Date()
    };
    
    this.likes.set(likeId, like);
    
    // Update post likes count
    const post = this.posts.get(postId);
    if (post) {
      post.likesCount = (post.likesCount || 0) + 1;
      this.posts.set(postId, post);
    }
    
    return like;
  }

  async unlikePost(userId: string, postId: string): Promise<void> {
    const likeId = `${userId}-${postId}`;
    
    if (this.likes.has(likeId)) {
      this.likes.delete(likeId);
      
      // Update post likes count
      const post = this.posts.get(postId);
      if (post && post.likesCount! > 0) {
        post.likesCount = post.likesCount! - 1;
        this.posts.set(postId, post);
      }
    }
  }

  async isPostLiked(userId: string, postId: string): Promise<boolean> {
    const likeId = `${userId}-${postId}`;
    return this.likes.has(likeId);
  }

  async getCommentsByPost(postId: string): Promise<CommentWithUser[]> {
    const comments = Array.from(this.comments.values())
      .filter(comment => comment.postId === postId)
      .sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
    
    return comments.map(comment => ({
      ...comment,
      user: this.users.get(comment.userId)!,
    }));
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const id = randomUUID();
    const comment: Comment = {
      ...insertComment,
      id,
      createdAt: new Date()
    };
    this.comments.set(id, comment);
    
    // Update post comments count
    const post = this.posts.get(insertComment.postId);
    if (post) {
      post.commentsCount = (post.commentsCount || 0) + 1;
      this.posts.set(insertComment.postId, post);
    }
    
    return comment;
  }
}

export const storage = new MemStorage();
