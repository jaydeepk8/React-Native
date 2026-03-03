import axios from 'axios';

const API_KEY = 'AIzaSyDjippXroxYYajiehrZbDYab2sC5toyY9E';

async function authentication(mode, email, password) {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:${mode}?key=${API_KEY}`;
  try {
    const response = await axios.post(url, {
      email: email,
      password: password,
      returnSecureToken: true
    });
    return response.data;
  } catch (error) {
    let message = 'Something went wrong!';
    if (error.response && error.response.data && error.response.data.error && error.response.data.error.message) {
      message = error.response.data.error.message;
    }
    throw new Error(message);
  }
  const token = response.data.idToken
  return token
}

export function createUser(email, password) {
  return authentication('signUp', email, password);
}

export function login(email, password) {
  return authentication('signInWithPassword', email, password);
}
