/**
 * User Model - In-memory storage
 * In production, replace this with a database (MongoDB, PostgreSQL, etc.)
 */


let users = [];
let userIdCounter = 1;

class User {
  /**
   * Create a new user
   */
  static create(userData) {
    const newUser = {
      id: userIdCounter++,
      username: userData.username,
      email: userData.email,
      password: userData.password, 
      fullName: userData.fullName,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    return newUser;
  }

  /**
   * Find user by ID
   */
  static findById(id) {
    return users.find(user => user.id === parseInt(id));
  }

  /**
   * Find user by email
   */
  static findByEmail(email) {
    return users.find(user => user.email.toLowerCase() === email.toLowerCase());
  }

  /**
   * Find user by username
   */
  static findByUsername(username) {
    return users.find(user => user.username.toLowerCase() === username.toLowerCase());
  }

  /**
   * Get all users (without passwords)
   */
  static getAll() {
    return users.map(user => ({
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.fullName,
      createdAt: user.createdAt
    }));
  }

  /**
   * Delete user by ID
   */
  static deleteById(id) {
    const index = users.findIndex(user => user.id === parseInt(id));
    if (index !== -1) {
      users.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Update user
   */
  static update(id, updateData) {
    const user = this.findById(id);
    if (user) {
      Object.assign(user, updateData);
      return user;
    }
    return null;
  }
}

module.exports = User;
