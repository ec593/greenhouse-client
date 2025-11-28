const BASE_URL = "http://localhost:3000";

export const login = async (username, password) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};

export const register = async (username, password) => {
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};

export const fetchData = async (token) => {
//   const res = await fetch(`${BASE_URL}/data`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return res.json();
return [];
};

export const fetchAlerts = async (token) => {
//   const res = await fetch(`${BASE_URL}/alerts`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return res.json();
return [];
};
