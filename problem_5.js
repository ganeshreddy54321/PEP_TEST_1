const users = [
  { id: 1, name: "Alice", isActive: true, membership: "premium" },
  { id: 2, name: "Bob", isActive: false, membership: "premium" },
  { id: 3, name: "Charlie", isActive: true, membership: "basic" },
  { id: 4, name: "David", isActive: true, membership: "premium" },
  { id: 5, name: "Eve", isActive: false, membership: "basic" }
];

// const users2=[];
// let l=users.length;
// for(let i=0; i<l; i++){
//   if(users[i].isActive=="true" && users[i].membership=="premium")
//   {
//     users2.push(users[i]);
//   }
// }

// console.log(users2);

let user1=users.filter(n=> n.isActive==true && n.membership=="premium");
console.log(user1)
