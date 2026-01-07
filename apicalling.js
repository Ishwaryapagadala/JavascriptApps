//api calling logic with async await 
const gettodos = async () =>
{
    try{
        const result = await fetch("https://jsonplaceholder.typicode.com/todos");
        const data = await result.json();
        console.log(data);
    }
    catch(error){
        console.log(error);
    }
};
gettodos();