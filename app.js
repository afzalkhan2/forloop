
// var input= +prompt("Enter Table Name :")
// var limit=+prompt("Enter Limit")


// for(var i=1; i<=limit;i++){

//     document.write(input+" &nbsp; &emsp;  * &nbsp; &emsp;  " +i+" &nbsp; &emsp; = &nbsp; &emsp; "+(i*input)+"<br>")
// }


// var arr=[]
// var input=+prompt("Enter lenth of Array : ")
// for(var i=0; i<input;i++){


//     var userScore=+prompt("Enter Score of player "+ i)
//     arr.push(userScore) 
// }

// for(var i=0;i<arr.length;i++){


//     document.write("<h1> Score of "+i+"  : "+arr[i]+"</h1>")
// }


var subjectArr=[]
var subjectMarks=[] 
var studentName=prompt("Enter Student Name:  ")
var input=+prompt("Enter Total subjects  :")

var totalMarks=input*100;
var obtainMarks;

for(var i=0; i<input; i++){


    var subjectName=prompt("Enter Subject Name :")
    subjectArr.push(subjectName)

}

for(var i=0; i<subjectArr.length; i++){

var marks=prompt("Enter Subject Marks of "+subjectArr[i]+" : ")
if(!marks || isNaN(marks)){

    alert("Enter Marks only "+subjectArr[i])
    i--;
}else if(marks>100){

    alert("Please enter marks with region 0 to 100 for "+subjectArr[i])
    i--;
}else if( marks<0){

alert("Negative marks are not allowed ! "+subjectArr[i])
i--;
}else{

subjectMarks.push(marks);
}




}

for(var i=0; i<subjectMarks; i++){

   obtainMarks=obtainMarks+subjectMarks[i]


}

var percentage= (obtainMarks/totalMarks)*100;

