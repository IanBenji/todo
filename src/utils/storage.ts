import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Todo } from '../types';

const USERS_KEY = '@users';
const TODOS_KEY = '@todos';
const CURRENT_USER_KEY = '@currentUser';

// User storage functions
export const getUsers = async (): Promise<User[]> => {
  try {
    const usersJson = await AsyncStorage.getItem(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

export const saveUsers = async (users: User[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users:', error);
  }
};

export const addUser = async (user: User): Promise<void> => {
  const users = await getUsers();
  users.push(user);
  await saveUsers(users);
};

export const updateUser = async (updatedUser: User): Promise<void> => {
  const users = await getUsers();
  const index = users.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    await saveUsers(users);
  }
};

export const deleteUser = async (userId: string): Promise<void> => {
  const users = await getUsers();
  const filteredUsers = users.filter(u => u.id !== userId);
  await saveUsers(filteredUsers);
};

// Current user functions
export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const userJson = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

export const setCurrentUser = async (user: User | null): Promise<void> => {
  try {
    if (user) {
      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      await AsyncStorage.removeItem(CURRENT_USER_KEY);
    }
  } catch (error) {
    console.error('Error setting current user:', error);
  }
};

// Todo storage functions
export const getTodos = async (): Promise<Todo[]> => {
  try {
    const todosJson = await AsyncStorage.getItem(TODOS_KEY);
    return todosJson ? JSON.parse(todosJson) : [];
  } catch (error) {
    console.error('Error getting todos:', error);
    return [];
  }
};

export const saveTodos = async (todos: Todo[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos:', error);
  }
};

export const addTodo = async (todo: Todo): Promise<void> => {
  const todos = await getTodos();
  todos.push(todo);
  await saveTodos(todos);
};

export const updateTodo = async (updatedTodo: Todo): Promise<void> => {
  const todos = await getTodos();
  const index = todos.findIndex(t => t.id === updatedTodo.id);
  if (index !== -1) {
    todos[index] = updatedTodo;
    await saveTodos(todos);
  }
};

export const deleteTodo = async (todoId: string): Promise<void> => {
  const todos = await getTodos();
  const filteredTodos = todos.filter(t => t.id !== todoId);
  await saveTodos(filteredTodos);
};

export const getUserTodos = async (userId: string): Promise<Todo[]> => {
  const todos = await getTodos();
  return todos.filter(t => t.userId === userId);
};
