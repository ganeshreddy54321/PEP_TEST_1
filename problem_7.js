function fun1()
{
    var count=0;
    function fun2(){
        count++;
        console.log(count);
    }
    return fun2;
}

var myfun=fun1();
myfun();
myfun();
myfun();
