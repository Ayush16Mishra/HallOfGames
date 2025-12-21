export async function verifyUser(email: string, password: string) {
  // check DB for user
  return { id: "123", email, role: "user" }; // mock example
}

export async function createUser(email: string, password: string) {
  // create new user in DB
  return { id: "124", email, role: "user" }; // mock example
}
