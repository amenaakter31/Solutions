# Type Narrowing in TypeScript

## Introduction

Type Narrowing is a process in TypeScript where we use conditions to identify the specific type of a variable.

A variable can have multiple types. Type Narrowing helps TypeScript understand which type of value is being used so that we can use the correct methods and properties.

**Example:**

```ts
function processInput(data: string | number) {
    if (typeof data === "string") {
        return data.toLowerCase();
    } else {
        return data * 10;
    }
}

console.log(processInput("HELLO"));
console.log(processInput(10));
```

**Output:**

```text
hello
100
```

## Detailed Explanation

Type Narrowing is important because a variable can have multiple possible types. It helps TypeScript identify the actual type before performing specific operations.

Some common Type Narrowing techniques are `typeof`, Truthiness, Equality Checking, `instanceof`, `in` Operator, and Discriminated Unions.

## 1. typeof Operator

The `typeof` operator is used to check primitive types such as string, number, and boolean.

```ts
function check(value: string | number) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value * 2);
    }
}

check("hello");
check(10);
```

**Output:**

```text
HELLO
20
```

## 2. instanceof Operator

The `instanceof` operator checks whether a value is an instance of a particular class.

```ts
function checkDate(value: Date | string) {
    if (value instanceof Date) {
        console.log(value.getFullYear());
    } else {
        console.log(value.toUpperCase());
    }
}

checkDate(new Date("2025-01-01"));
checkDate("hello");
```

**Output:**

```text
2025
HELLO
```

## 3. in Operator

The `in` operator checks whether a specific property exists in an object.

```ts
type Bird = { fly: () => void };
type Fish = { swim: () => void };

function move(animal: Bird | Fish) {
    if ("fly" in animal) {
        animal.fly();
    } else {
        animal.swim();
    }
}

move({ fly: () => console.log("Flying") });
move({ swim: () => console.log("Swimming") });
```

**Output:**

```text
Flying
Swimming
```

## Conclusion

Type Narrowing is an important feature of TypeScript. It helps identify a specific type using different techniques such as `typeof`, `instanceof`, and the `in` operator. It makes code safer and easier to understand.
