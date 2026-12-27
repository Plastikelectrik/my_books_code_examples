interface User {
  id: number;
  name: string;
}

const json = '{"id":"7","username":"ana"}';

// This compiles without errors and is completely false
const user = JSON.parse(json) as User;
console.log(user.name?.toUpperCase());
console.log(user.id + 1);
