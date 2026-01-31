const cart = [
  { itemName: "Wireless Mouse", itemPrice: 25 },
  { itemName: "Gaming Monitor", itemPrice: 300 },
  { itemName: "USB-C Cable", itemPrice: 15 },
  { itemName: "Mechanical Keyboard", itemPrice: 120 },
  { itemName: "Webcam", itemPrice: 85 }
];
let l=cart.length;
for(let i=0; i<l; i++)
{
    for(let j=i; j<l; j++)
    {
        if(cart[i].itemPrice>cart[j].itemPrice)
        {
            let temp=cart[i];
            cart[i]=cart[j];
            cart[j]=temp;
        }
    }
}
console.log(cart);