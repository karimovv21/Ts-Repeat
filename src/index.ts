//@ts-ignore
import "./main.css";

// type car =  "bmw" | "ferrari" | "audi";
// type job =  "developer" | "designer" | "flutter";

// type IPerson = {
//     name: string;
//     age: number;
//     address: {
//         city: string;
//         country: string;
//         zipcode: number;
//     };
//     job: job;
//     car: car;
//     // eat: ()=> void;
// };
// const person: IPerson = {
//     name: "Sardor",
//     age: 23,
//     address: {
//         city: "Andijan",
//         country: "Uzbekistan",
//         zipcode: 123456,
//     },
//     job: "developer",
//     car: "ferrari",
//     // eat: () =>{
//     //     console.log(person.name + " is eating....");
//     // }
// };
// person.eat();
// console.log(person);

// const person2 = {...person};
// person2.car = "bmw";
// person2.job = "flutter";
// console.log(person2);
// person2.name = "Ali";

// const person3 = window.structuredClone(person);
// console.log(person3);


// let date = new Date();
// let str = new String("hello")
// console.log(str);

// class User {
//     name: string;
//     age: number;
//     constructor(name: string, age: number) {
//         this.name = name;
//         this.age = age
//     }

//     eat(){
//         console.log(`${this.name} is eating....`);
//     }
// };

// const user = new User("Ali", 32);
// console.log(user);

// type car = "Damas" | "Cobalt" | "Gentra" | "Tahoe";
// type job = "Driver" | "Builder" | "Developer" | "Singer";
// type city = "Andijon" | "Namangan" | "Farg'ona" | "Tashkent" | "Surxondaryo" | "Buxoro" | "Navoiy" | "Qashqadaryo";
// type phone = "IPone" | "Redmi" | "Samsung" | "Infinix" | "Tecno" | "Realmi" | "Honor";
// type computer = "Hp" | "Macbook" | "Microsoft" | "Asus" | "MSi" | "Dell" | "Acer";
// type country = "Uzb" | "Usa" | "Rus" | "BAA" | "Ger" | "Kaz" | "Tjk" | "Eron" | "Canada" | "Afrika";
// type repper = "Eminiem" | "50cent" | "2pac" | "icecube" | "dr.dre";
// type footballPlayers = "Ronaldo" | "Messi" | "Neymar" | "Mbape" | "Foden";
// type colors = "red" | "blue" | "gold" | "yellow" | "black" | "white";
// type input = "input" | "button" | "checkbox" | "range" | "radio";
// type books = "Men" | "hamsa" | "boburnoma";
// type subjects = "math" | "english" | "ruski yazik" | "kimyo" | "fizika";
// type pets = "dog" | "cat" | "cow" | "horse";
// type wildAnimals = "lion" | "fox" | "wolf" | "bear" | "giraffe";
// type games = "PUBG" | "blur" | "mortal kombat" | "eFootball" | "mobile legends";
// type mensParfum = "Blue de chanel" | "aroma note" | "phanamore" | "qaed al fursan";
// type MMA = "habib" | "hamzat" | "islom" | "mcgregor" | "arman" | "sean";
// type f1 = "ferrari" | "mercades" | "red bull" | "bull recing" | "maclaren" | "cadilac";
// type f1drivers = "Max" | "Charles" | "hamilton" | "isak" | "lando" | "oskar";
// type supercars = "bugatti" | "pagani" | "amg one" | "keonigseg" | "byd";

// type IAli = {
//     name: string;
//     age: number;
//     adress: {
//         city: string;
//         country: string;
//         streetNum: number;
//     };
//     car: car;
//     // hobby: ()=> void
// }
// const ali: IAli = {
//   name: "Ali",
//   age: 19,
//   adress: {
//     city: "asaka",
//     country: "andijan",
//     streetNum: 17,
//   },
//   car: "Cobalt",
// //   hobby: ()=>{
// //     console.log(ali.name + " is hobby play game");
// //   }
// }
// console.log(ali);

// const ali2 = {...ali};
// ali2.name = "bobur";
// ali2.car = "Gentra";
// ali2.age = 22;
// console.log(ali2);

// const ali3 = window.structuredClone(ali);
// console.log(ali3);



// type IBobur = {
//     name: string;
//     age: number;
//     car: car;
//     job: job;
//     city: string;
//     // walk: ()=> void;
// }
// const bobur: IBobur ={
//     name: "Bobur",
//     age: 34,
//     car: "Tahoe",
//     job: "Developer",
//     city: "Tashkent",
//     // walk: ()=>{
//     //     console.log(bobur.name + "Is walking");
//     // }
// }
// console.log(bobur);

// const bobur2 = {...bobur};
// bobur2.age = 40;
// bobur2.name = "Mirzo";
// bobur2.job = "Singer";
// bobur2.car = "Cobalt"
// console.log(bobur2);

// const bobur3 = window.structuredClone(bobur);
// console.log(bobur3);


// type ISherzod = {
//     name: string;
//     age: number;
//     city: city;
//     car: car;
//     job: job;
//     isMarried: boolean;
// }
// const sherzod: ISherzod = {
//     name: "Sherzod",
//     age: 17,
//     city: "Farg'ona",
//     car: "Gentra",
//     job: "Builder",
//     isMarried: false,
// }
// console.log(sherzod);

// const sherzod2 = {...sherzod};
// sherzod2.name = "Odijon";
// sherzod2.age = 18;
// sherzod2.isMarried = true;
// console.log(sherzod2);

// const sherzod3 = window.structuredClone(sherzod);
// console.log(sherzod3);



// type IYusuf = {
//     name: string;
//     age: number;
//     job: job;
//     phone: phone;
//     // swim: ()=> void;
// }
// const yusuf: IYusuf = {
//     name: "MuhammadYusuf",
//     age: 21,
//     job: "Singer",
//     phone: "Realmi",
//     // swim: ()=>{
//     //     console.log(yusuf.name + " Is swiming");
//     // }
// }
// // yusuf.swim();
// console.log(yusuf);

// const yusuf2 = {...yusuf};
// yusuf2.name = "Muhammad";
// yusuf2.age = 22;
// yusuf2.job = "Builder";
// yusuf2.phone = "Samsung"
// console.log(yusuf2);

// const yusuf3 = window.structuredClone(yusuf);
// console.log(yusuf3);


// type IMsobir = {
//     name: string;
//     age: number;
//     isMarried: boolean;
//     city: city;
//     phone: phone;
//     computer: computer;
//     job: job;
// }

// const msobir: IMsobir = {
//     name: "MuhammadSobir",
//     age: 20,
//     isMarried: true,
//     city: "Navoiy",
//     phone: "Tecno",
//     job: "Developer",
//     computer: "MSi"
// }
// console.log(msobir);

// const msobir2 = {...msobir};
// msobir2.name = "Muhammadjon";
// msobir2.age = 30;
// msobir2.isMarried = false;
// msobir2.phone = "IPone"
// console.log(msobir2);

// const msobir3 = window.structuredClone(msobir);
// console.log(msobir3);


// type IAlijon = {
//     name: string;
//     age: number;
//     car: car;
//     country: country;
//     // language: ()=> void;
// }
// const alijon: IAlijon = {
//     name: "Alijon",
//     age: 33,
//     car: "Gentra",
//     country: "Canada",
//     // language: ()=>{
//     //     console.log(alijon.name + " is speak 3 languages");
//     // }
// }
// // alijon.language()
// console.log(alijon);

// const alijon2 = {...alijon};
// alijon2.country = "Rus";
// alijon2.age = 20;
// alijon2.name = "Ali"
// console.log(alijon2);

// const alijon3 = window.structuredClone(alijon);
// console.log(alijon3);

// type IOdil = {
//     name: string;
//     age: number;
//     repper: repper;
//     car: car;
//     computer: computer;
//     phone: phone;
// }
// const odil: IOdil = {
//     name: "Odiljon",
//     age: 18,
//     repper: "Eminiem",
//     car: "Gentra",
//     computer: "Macbook",
//     phone: "Infinix"
// }
// console.log(odil);

// const odil2 = {...odil};
// odil2.name = "Rizo";
// odil2.computer = "Dell";
// console.log(odil2);

// const odil3 = window.structuredClone(odil);
// console.log(odil3);


// type IJasur = {
//     name: string;
//     age: number;
//     footballPlayer: footballPlayers;
//     car: car;
//     country: country;
//     city: city;
// }
// const jasur: IJasur = {
//     name: "Jasur",
//     age: 19,
//     footballPlayer: "Messi",
//     car: "Cobalt",
//     country: "Usa",
//     city: "Farg'ona"
// }
// console.log(jasur);

// const jasur2 = {...jasur};
// jasur2.name = "Behruz"
// jasur2.city = "Namangan";
// jasur2.footballPlayer = "Foden";
// console.log(jasur2);

// const jasur3 = window.structuredClone(jasur);
// console.log(jasur3);

// type IFerrari = {
//    horsePower: string;
//    price: number;
//    maxSpeed: number;
//    color: colors;
//    country: country;
// }
// const ferrari: IFerrari = {
//     horsePower: "432hp",
//     price: 100000,
//     maxSpeed: 320,
//     color: "red",
//     country: "BAA"
// }
// console.log(ferrari);

// const ferrari2 = {...ferrari};
// ferrari2.color = "white";
// ferrari2.horsePower = "400hp";
// console.log(ferrari2);

// const ferrari3 = window.structuredClone(ferrari);
// console.log(ferrari3);


// type IHtml = {
//     form: string;
//     button: string;
//     input: input;
//     // version: ()=> void;
// }
// const html: IHtml = {
//     form: "HeadingElement",
//     button: "ButtonElement",
//     input: "checkbox",
//     // version: ()=>{
//     //     console.log(html.input + " this is HTmlButtonElement");
//     // }
// }
// // html.version()
// console.log(html);

// const html2 = {...html};
// html2.button = "Button";
// html2.input = "radio";
// console.log(html2);

// const html3 = window.structuredClone(html)
// console.log(html3);


// type IRead = {
//     read: books;
//     page: number;
//     price: number;
//     city: city;
// }
// const read: IRead = {
//     read: "boburnoma",
//     page: 100,
//     price: 50,
//     city: "Tashkent"
// }
// console.log(read);

// const read2 = {...read};
// read2.price = 100;
// read2.page = 96;
// console.log(read2);

// type ISchool = {
//     schoolNum: number;
//     startAt: string;
//     teachers: boolean;
//     subject: subjects;
// }
// const school: ISchool = {
//     schoolNum: 21,
//     startAt: "8:00pm",
//     teachers: true,
//     subject: "kimyo",
// }
// console.log(school);

// const school2 = {...school};
// school2.schoolNum = 34;
// school2.startAt = "13:05am";
// school2.subject = "english";
// console.log(school2);

// const school3 = window.structuredClone(school);
// console.log(school3);

// type IPet = {
//     name: string;
//     age: number;
//     pet: pets;
//     eat: ()=> void
// }
// const pet: IPet = {
//     name: "Mosh",
//     age: 1,
//     pet: "cat",
//     eat: ()=>{
//         console.log(pet.name + " is eating...");
//     }
// }
// console.log(pet);

// const pet2 = {...pet};
// pet2.age = 2;
// pet2.name = "Miyov";
// console.log(pet2);


// type IZoo = {
//     name: string;
//     city: city;
//     country: country;
//     wildAnimals: wildAnimals;
// }
// const zoo: IZoo = {
//     name: "Madagaskar",
//     city: "Andijon",
//     country: "Uzb",
//     wildAnimals: "wolf"
// }
// console.log(zoo);

// const zoo2 = {...zoo};
// zoo2.wildAnimals = "lion";
// zoo2.country = "Canada"
// console.log(zoo2);


// type IGame = {
//     phone: phone;
//     game: games;
//     ram: string;
//     rom: string;
//     color: colors;
// }
// const game: IGame = {
//     phone: "Redmi",
//     game: "PUBG",
//     ram: "8gb",
//     rom: "128gb",
//     color: "blue"
// }
// console.log(game);

// const game2 = {...game};
// game2.color = "red";
// game2.phone = "Honor";
// game2.game = "blur";
// console.log(game2);


// type IParfum = {
//     name: mensParfum;
//     ml: number;
//     type: string;
//     likely: ()=> void
// }
// const parfum: IParfum = {
//     name: "aroma note",
//     ml: 100,
//     type: "Eau de parfum",
//     likely: ()=>{
//         console.log(parfum.name + " fragant");
//     }
// }
// console.log(parfum);

// const parfum2 = {...parfum};
// parfum2.name = "phanamore";
// parfum2.type = "Parfum";
// console.log(parfum2);


// type IChemp = {
//     name: MMA;
//     weight: string;
//     age: number;
//     chempion: boolean;
//     record: number;
// }
// const chemp: IChemp = {
//     name: "hamzat",
//     age: 29,
//     weight: "77kg",
//     chempion: true,
//     record: 15-1
// }
// console.log(chemp);

// const chemp2 = {...chemp};
// chemp2.age = 30;
// chemp2.name = "arman";
// chemp2.record = 10;
// console.log(chemp2);


// type IFormula1 = {
//     name: f1;
//     drivers: f1drivers;
//     speed: number;
//     danger: boolean;
// }
// const formula1: IFormula1 = {
//     name:"bull recing",
//     drivers: "Max",
//     speed: 330,
//     danger: true,
// }
// console.log(formula1);

// const formula2 = {...formula1};
// formula2.danger = false;
// formula2.name = "ferrari";
// formula2.drivers = "hamilton";
// console.log(formula2);


// type ISpeed = {
//     name: supercars;
//     speed: number;
//     year: number;
//     color: colors;
//     voise: ()=> void
// }
// const speed: ISpeed = {
//     name: "bugatti",
//     speed: 496,
//     year: 2018,
//     color: "black",
//     voise: ()=>{
//         console.log(speed.name + " this car is the best");
//     }
// }
// console.log(speed);

// const speed2 = {...speed};
// speed2.name = "keonigseg";
// speed2.color = "red";
// speed2.year = 2020;
// speed2.speed = 300
// console.log(speed2);


// ? - ozgaruvchi nomidan keynla ? qoshilsa yani ixtiyoriy degan manoni bildiradi. istasak bunga qiymat jonatamiz qiymat jonatmasligimiz ham mumkin.
// "class"larda public bilan yaratilgan proportylarni hohlagan joyida ishlatish uchun ruxsat bor.
// private bilan  yaratilgan proportylarni esa faqat gina "class"ni ichida ozgartira olamiz undan tashqarida ishlatishga ruxsat yoq.
// type bilan interface farqi, type bir biridan vorislik ololmaydi.
// 


function fn<T extends string | number>(a: T): T{
    return a;
};

fn("salom");
fn(12345);

console.log(fn("salom"));
console.log(fn(12345));