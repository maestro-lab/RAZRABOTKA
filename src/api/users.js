
const API_URL = "https://randomuser.me/api/?results=100&seed=dashboard-users";

export async function getUsers() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Не удалось загрузить пользователей");
  }

  const data = await response.json();

  return data.results.map((user) => ({
    id: user.login.uuid,
    firstName: user.name.first,
    lastName: user.name.last,
    fullName: `${user.name.first} ${user.name.last}`,
    email: user.email,
    phone: user.phone,
    age: user.dob.age,
    gender: user.gender,
    country: user.location.country,
    city: user.location.city,
    address: `${user.location.street.number} ${user.location.street.name}`,
    picture: user.picture.large,
    nationality: user.nat
  }));
}
