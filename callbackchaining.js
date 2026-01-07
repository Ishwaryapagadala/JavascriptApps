//call back chaining
const s_Details = () => {
    console.log("StudentInfo");
    setTimeout(() => {
        let roll_nums = [1,2,3,4,5];
        console.log(roll_nums);
        setTimeout((roll_nums) => {
            let data = {
                s_name:"Ishu",
                Qualification:"B.tech"
            }
            console.log(`s_name is ${data.s_name} Qualification is ${data.Qualification}
                roll_nums is ${roll_nums}`);
        },2000,roll_nums[1])
    },2000)

}
s_Details();
//if we implement logic with multiple callback there maybe a call back hell pblm