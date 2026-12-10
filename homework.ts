//Homework
//1.1
let fullName: string = "Jake"

let age: number = 22

let gpa: number = 4.5

let isStudent: boolean = false

//1.2
let price: number = 50000
let isActive: boolean = true

//2.1
let skills: string[] = ["skating","singing","dancing"]

let scores: number[] = [5,4,3,5]

//2.2
let car: {
    brand: string,
    year: number,
    isElectric: boolean
} = {
    brand: "BMW",
    year: 2019,
    isElectric: false
}


//3.1
let product: [string, number, boolean]
product = ["Coca Cola",5,true]
//Agar tartib buzilsa, masalan string turgan joyga number yozilsa TS xato beradi, chunki tuple da berilgan type'larni joylarini almashtirib bo'lmaydi,tartib bo'yicha ketishi shart

//3.2
let coordinates: [number, number]
coordinates = [67.67, 89.00]


//4.1
function calculateTotal(price: number, qty: number): number {
    return price * qty
}

console.log(calculateTotal(90000,5))

//4.2
function greet(name: string, title?: string): string{
    if(title) {
        return "Welcome, " + title + " " + name
    } else{
        return "Welcome, " + name
    }
}

console.log(greet("Chase","Mr"))

//4.3
function logInfo(message: string): void{
    console.log(message);
    
}

logInfo("Server is working successfully!")

//5
function formatId(id: string | number): string{
    if(typeof id === "number"){
        return "ID-" + id
    } else{
        return id.toUpperCase()
    }
}

console.log(formatId(123456))
console.log(formatId("abc"))

//6.1
type OrderStatus = "pending" | "paid" | "cancelled"
let currentOrderStatus: OrderStatus = "paid"

//6.2
function move(direction: "left" | "right" | "up" | "down"): string{
    if(direction === "left"){
        return "Moving left"
    } else if(direction === "right"){
        return "Moving right"
    } else if(direction === "up"){
        return "Moving up"
    } else{
        return "Moving down"
    }

    
}

console.log(move("left"))

//7
interface User {
    id: number,
    name: string,
    email?: string,
    isAdmin: boolean
}

let users: User[] = [
    {
        id: 1,
        name: "Mateo",
        email: "mateo@gmail.com",
        isAdmin: true
    },
    {
        id: 2,
        name: "Lila",
        isAdmin: false
    }

]


//8.1
type ProductId = string | number

interface Product {
    id: ProductId,
    title: string,
    price: number
}

//8.2
//interface/ extends
interface Person{
    name: string,
    age: number
}

interface Student extends Person{
    grade: number
}

//type/ &(intersection)
type PersonType = {
    name: string,
    age: number
}

type StudentType = PersonType & {
    grade: number
} 


//Qo'llanilish sohasi: interface faqat obyektlar (va klasslar) tuzilishini tasvirlaydi, type esa har qanday turlarni — primitivlar (string | number), tuple va literallarni ("paid" | "pending") ham ifodalay oladi.
//Kengaytirish va birlashtirish: interface bir xil nom bilan qayta e'lon qilishni qo'llab quvvatlaydi (Declaration Merging — maydonlari birlashadi) va extends orqali kengaytiriladi, type ni esa qayta e'lon qilib bo'lmaydi va u & (intersection) orqali birlashtiriladi.


