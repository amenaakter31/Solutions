//* solution1

function multiplyValue(a: number, b: number = 2): number {
    return a * b;
}



//* solution2

function processInput(data : string | number | boolean) {

    if(typeof data === "string"){
        return `${data.trim().toLowerCase()}`;
    } else if(typeof data === "number"){
        return data * 10;
    } else if(typeof data === "boolean"){
        if(data === true){
            return "Active";
        } else {
            return "Inactive";
        }
    }
}


//* solution3

function formatCoordinate ( data : readonly [number, number, string]): string {
    const latitude:number = data[0];
    const longitude:number = data[1];
    const locationName : string = data[2];
    
    return `Location: ${locationName} (${latitude}, ${longitude})`;
}


//* solution4

function concatenateArrays<T>(...args: T[][]): T[] {
    return args.flat();
}


//* solution5

interface Course{
    title: string;
    students: number;
    isPublished: boolean;
} 

function getPopularCourses(course: Course[], minStudents: number): Course[] {
    return courses.filter((course) => {
        return course.isPublished === true && 
        course.students >= minStudents;

    });
}

const courses = [
  { title: "TypeScript Mastery", students: 120, isPublished: true },
  { title: "Draft Course", students: 200, isPublished: false },
  { title: "Basic HTML", students: 45, isPublished: true },
  { title: "Next.js Pro", students: 85, isPublished: true }
];

// courses error dekhae (const courses) ta tai kete deoa hoi ni.

//* solution6

function pluckValues <T, K extends keyof T> (items: T[], key: K): T[K][] {
     
    return items.map((item) => item[key]);
}

const users = [
  { id: 1, name: "Rakib", role: "Admin" },
  { id: 2, name: "Sadia", role: "Editor" },
  { id: 3, name: "Tariq", role: "Subscriber" }
];



//* solution7

class Employee{
   protected name: string;
   private baseSalary: number;

   constructor(name: string, baseSalary: number){
    this.name = name;
    this.baseSalary = baseSalary;
   }

   getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
   }
}

class Manager extends Employee{
    private department: string;

    constructor(name: string, baseSalary: number, department: string){
        super(name, baseSalary)
        this.department = department;
    }
    
    getRoleInfo(): string {
        return `Manager of ${this.department}: ${this.name}`;
    }

}


//* solution8

function validateAgeAsync(age: number): Promise<string> {

    return new Promise((resolve, reject) => {

        if (age >= 18) {
            setTimeout(() => {
                resolve("Access Granted");
            }, 1000);
        } else {
            reject(new Error("Access Denied: Must be 18 or older"));
        }

    });
}

async function main() {

    try {
        const result = await validateAgeAsync(15);
        console.log(result);
    } 
    catch (error) {
        console.log(error);
    }

}

main();
