import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
});

const jsonPlaceholderApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

export const fetchProducts = async () => {
  try {
    const response = await api.get('/products');
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch products');
  }
};

export const fetchUserProfile = async () => {
  try {
    const response = await jsonPlaceholderApi.get('/users/1');
    const user = response.data;
    return {
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: `${user.address.street}, ${user.address.city}, ${user.address.zipcode}`,
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    };
  } catch (error) {
    throw new Error('Failed to fetch user profile');
  }
};

export const fetchUserOrders = async () => {
  try {
  
    const response = await jsonPlaceholderApi.get('/posts?userId=1');
    const posts = response.data.slice(0, 3); 
    return posts.map((post, index) => ({
      id: post.id,
      date: `2025-09-${15 + index * 5}`, 
      total: 29.99 + index * 15, 
      status: index < 2 ? 'Delivered' : 'Pending', 
    }));
  } catch (error) {
    throw new Error('Failed to fetch user orders');
  }
};