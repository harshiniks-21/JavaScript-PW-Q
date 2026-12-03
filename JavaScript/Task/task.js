//factorial of a number
 function calculator(){
    let no=5;
    let fact=1;
   for(let i=1;i<=no;i++)
    {
            fact = fact * i;
    }
console.log(fact);
}
calculator();

    


// //! reverse a string without using inbuilt method
// let s1="JavaScript"
// let reverse=""
// for(let i=s1.length-1;i>=0;i--)
// {
//         reverse= reverse+ s1.charAt(i);
// }
// console.log(reverse)

// //! reverse a string with using inbuilt methods
// let s2="JavaScript"
// console.log(s2.split("").reverse().join(""))

//! reverse a Word in a Sentence with using inbuilt methods
// let s3="My name is Harshini"
// let word=s3.split(" ")
// console.log(word)
// word[3]=word[3].split("").reverse().join("")
// console.log(word[3])
// let result=word.join(" ")
// console.log(result)




//!reverse a whole sentence using inbuilt Methods.
// let sent="Am Practising JavaScript Programming language"
// rev=sent.split(" ").reverse().join(" ")
// console.log(rev)

//!reverse a whole sentence without using inbuilt Methods.
// let str="Javascript is my fav programming language"
// let res=""
// let word=""
// for(let i=str.length-1;i>=0;i--)
// {
//        if(str[i]!==" ")
//        {
//         word=str[i]+word
//        }
//        else{
//         res=res+word+" "
//         word=" "
//        }
// }
// res=res+word
// console.log(res)






//! reverse a Word in a Sentence WithOut using inbuilt methods

//*1**LEAP YEAR.
// function isLeapYear(year) {
//   return (year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0);
// }
 

//console.log(isLeapYear(2027));
//* //*2>Reverse a number.
// let str=1234
// let rev=str.toString().split('').reverse('').join('');
// console.log(rev);
// //* //*3>Reverse words in a sentence
// let sen="My name is Harshini"
// let wrd=sen.split(' ')
// console.log(wrd);
// wrd[1]=wrd[1].split('').reverse('').join('')
// console.log(wrd[1])
// console.log(wrd)
// let result=wrd.join(" ")
// console.log(result)

// //* //*4>Even or Odd
// let a=15
// if(a%2==0)
// {
//   console.log(`${a} is an Even number`);
// }
// else
// {
       
//    console.log(`${a} is an Odd number`);

// }

// //* //* 5>Find the Largest of Three Numbers.
// let a1=10;
// let b1=5;
// let c1=1000;
// let d=Math.max(a1,b1,c1);
// console.log(d)
 
// //? without using built in function.
// function largest(a,b,c){
//        let large;
//        if(a>=c && a>=b)
//        {
//               largest=a;
//        }
//        else if (b>=c && b>=a)
//        {
//               largest=b;
//        }
//        else {
//               largest=c;
//        }
//        return largest;
// }
// console.log(largest(0,1,-5023456780))











// console.log(reversed);
// let s1="hello";
// console.log(s1.split("").reverse().join(""));

// let s1="My name is Harshini"
// let s2=s1.split(" ")
// console.log(s2)
// if(s2.length===1)
// {
//      let s3=s2.reverse();
//      console.log(s3)  
// }
// else{
//         console.log(s2)
// }
// let str = "My name is Harshini";

// let arr = str.split(" ");

// arr[3] = arr[3].split("").reverse().join("");

// let result = arr.join(" ");

// console.log(result);


// let  str1="JavaScript is my fav prgm language"
//  let str2 =str1.split(" ")
//  console.log(str2);
//  let word=str2[5]
// let rev=""
// for (let i=word.length-1;i>=0;i--)
// {
//         rev= rev+ word.charAt(i);
// }
// str2[5]=rev
// console.log(str2.join(" "))


// let a=20
// let d=a
// console.log(a)
// console.log(d)
// d=60
// console.log(a)
// console.log(d)
 
//* //6> Factorial number
let fact=1;
let number=5
for(let i=number;i>=1;i--){
       fact=fact*i
}

console.log(fact);

//* // 7>array elements in reverse order.
let arr=[10,20,30,40]
console.log(arr.reverse());

//* // 8>remove duplicate values from Array.
// let arr1=[10,20,20,30,40,50,60,10,20,30]
// let set=[...new Set(arr1)]
// console.log(set);

// //* // 9>String-Palindrome 
// function isPalindrome(str)
// {
//          let rev=str.split("").reverse("").join("")
//          if(str==rev)
//          {
//                 console.log("Given string is palindrome")
//          }
//          else{
//                 console.log("Given string is not a palindrome")
//          }
// }
// isPalindrome("nitin")
// isPalindrome("ram")
// isPalindrome("KanaK")

// //* // 10>Number Palindrome
// let no=121;
// let rev=0;
// let copy=no;
// while(no!=0)
// {
// let rem=no%10;
// rev=rev*10+rem;
// no=Math.floor(no/10);
// }
// if(copy==rev)
// {
// console.log("No is palindrome")
// }
// else
// {
// console.log("No is not Palindrome")
// }
// //* //11> Prime Number
// let num=5
// let count=0
// for(let i=1;i<=num;i++)
// {
//         if(num%i==0)
//         {
//                 count++;        
//         }
// }       if(count==2)
//         {
//                 console.log(`${num} is a prime number`)
//         }
//         else
//         {
//                  console.log(`${num} is  not a prime number`)
//         }
// //* // 12> vowels count.
//         let str = "Harshini";
//         let matches = str.match(/[aeiou]/gi);
//         if(matches){
//         console.log(matches);
//         console.log(matches.length);
//         }
//         else{
//         console.log("No vowels Found");       
//         console.log("0 Vowels");
//         }
// // * // 13>find the order of Occurence of a letter in a word.
//         let Word="Harshini"
//         Word=Word.toLowerCase();
//         let cnt={};
//         for(let i=0;i<Word.length;i++)
//         {
//                 let ch=Word[i];
//                 if(cnt[ch])
//                 {
//                         cnt[ch]++;
//                 }
//                 else{
//                         cnt[ch]=1;
//                     }
//         }
//         console.log(cnt);
//* 14>Write a JavaScript program that prints a multiplication table.
let no=5;
for(i=1;i<=10;i++)
{
        console.log(`${no} * ${i} = ${no*i}`);
}
//* 15>Write a program to remove duplicate characters from a string.
// let strr = "programming";
// let result = [...new Set(strr)].join("");//To convert the array back to a string we have to use join().
// console.log(result);
//*16>Write a program to remove duplicate characters from a string without using set.
let strrr = "programming";
let resultt = "";

for (let i = 0; i < strrr.length; i++) {
    if (!resultt.includes(strrr[i])) {
        resultt += strrr[i];
    }
}
console.log(resultt);

//*17> write a script to remove white space
let w_s="         Hello World            "
let ress=w_s.replace(/\s/g,"");
console.log(ress);

