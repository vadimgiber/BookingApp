export function createUser(name) {
  return {
    id: Date.now(),
    name: name,
  };
}
