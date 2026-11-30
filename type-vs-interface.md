# Type Aliases vs Interface in TypeScript

## Introduction

Both Type Aliases and Interfaces are used to define data structures and types in TypeScript. However, they have some differences.

Both can be used to define object structures, but Type Aliases support additional features such as Union Types, Intersection Types, Primitive Types, Tuples, and Function Types.

Interfaces are mainly used to define object structures. They support inheritance using the `extends` keyword, while Type Aliases use the Intersection (`&`) operator to combine multiple types.

## 1. Type Alias

A Type Alias allows us to create a custom name for an existing type or define a new type according to our needs.

It supports different types, including Union, Intersection, Primitive, Tuple, and Function Types.

**Example:**

```ts
type Id = number;

type Role = "admin" | "member";

type User = {
    name: string;
    age: number;
};

const user1: User = {
    name: "Mia",
    age: 25
};

const userId: Id = 101;
const userRole: Role = "admin";

console.log(user1);
console.log(userId);
console.log(userRole);
```

**Output:**

```text
{ name: 'Mia', age: 25 }
101
admin
```

## 2. Interface

An Interface is used to define the structure of an object. It specifies which properties an object should have and what their data types should be.

**Example:**

```ts
interface User {
    name: string;
    age: number;
}

const user1: User = {
    name: "Mina",
    age: 25
};

console.log(user1);
console.log(user1.name);
console.log(user1.age);
```

**Output:**

```text
{ name: 'Mina', age: 25 }
Mina
25
```

## 3. Inheritance: Type vs Interface

Both Type Aliases and Interfaces support extending or combining existing structures, but they use different approaches.

### Interface – Using `extends`

Interfaces use the `extends` keyword to inherit properties from another interface.

```ts
interface Person {
    name: string;
    age: number;
}

interface Employee extends Person {
    salary: number;
}

const employee: Employee = {
    name: "Rahim",
    age: 25,
    salary: 30000
};

console.log(employee);
console.log(employee.name);
console.log(employee.salary);
```

**Output:**

```text
{ name: 'Rahim', age: 25, salary: 30000 }
Rahim
30000
```

Here, the `Employee` interface extends the `Person` interface and inherits its properties.

### Type Alias – Using Intersection (`&`)

Type Aliases use the Intersection (`&`) operator to combine multiple types.

```ts
type Person = {
    name: string;
    age: number;
};

type Employee = Person & {
    salary: number;
};

const employee: Employee = {
    name: "Rahim",
    age: 25,
    salary: 30000
};

console.log(employee);
console.log(employee.name);
console.log(employee.salary);
```

**Output:**

```text
{ name: 'Rahim', age: 25, salary: 30000 }
Rahim
30000
```

Here, the `Employee` type combines the properties of `Person` with an additional `salary` property.

## Conclusion

Both Type Aliases and Interfaces are useful for defining types and object structures in TypeScript.

- Use **Type Aliases** when working with Union Types, Primitive Types, Tuples, Function Types, and other custom types.
- Use **Interfaces** when defining object structures, especially when you need to extend them using the `extends` keyword.

In general, both are suitable for defining object structures. The choice depends on the requirements and the features of the project.
