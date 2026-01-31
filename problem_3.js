let arr=[2,3,4,5,6];
let l=arr.length;
for(let i=0; i<l; i++)
{
    if(arr[i]%2==0)
    {
        arr[i]=arr[i]*arr[i];
    }
}
console.log(arr);