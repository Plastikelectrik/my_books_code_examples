interface User {
  id: number;
  name: string;
}

// The compiler does not know the real shape of this object
const loose = JSON.parse('{"id":1,"name":"Ana"}') as User;

// This object is created by our own code: its shape is known
function toUser(value: any): User {
  return {
    id: Number(value.id),
    name: String(value.name),
  };
}
const solid = toUser(
  JSON.parse('{"id":"2","name":"Leo"}'),
);

console.log(loose.id + 1, solid.id + 1);
