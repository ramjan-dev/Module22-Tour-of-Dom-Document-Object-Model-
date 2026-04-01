
//create element and set innerText or innerHeight

//const { Children } = require("react");

const newChild = document.createElement('li');

newChild.innerText = 'New born footballer here';

//find the parent where you will add the Children


const playersList = document.getElementById('Player-list');

// append the child to the parent

playersList.appendChild(newChild);


/*

একটি NodeList হলো DOM নোডগুলির (এলিমেন্ট, টেক্সট বা কমেন্ট) একটি সংগ্রহ, যা সাধারণত querySelectorAll()এর মতো জাভাস্ক্রিপ্ট মেথড অথবা childNodes এর মতো প্রোপার্টি দ্বারা রিটার্ন করা হয় । যদিও এগুলি জাভাস্ক্রিপ্ট অ্যারের মতো—এগুলিতে length প্রোপার্টি এবং ইনডেক্স-ভিত্তিক অ্যাক্সেসের সুবিধা রয়েছে—তবুও এগুলি "অ্যারের মতো" এবং এগুলিতে বেশিরভাগ অ্যারে মেথড (যেমন map বা filter) নেই
*/

/*

HTMLCollection হলো ডকুমেন্ট অবজেক্ট মডেল (DOM)-এ থাকা HTML এলিমেন্টগুলোর একটি অ্যারের মতো জীবন্ত সংগ্রহ (তালিকা), যা সাধারণত document.getElementsByTagName() বা document.getElementsByClassName() এর মতো মেথড দ্বারা রিটার্ন করা হয় ।এটি মূল ডকুমেন্টের পরিবর্তনগুলো প্রতিফলিতকরার জন্য স্বয়ংক্রিয়ভাবে আপডেট হয়

*/

/**
 * 
 * 
 * parentNode এবং childNodes হলো DOM প্রোপার্টি যা ট্রি স্ট্রাকচারে চলাচল করতে ব্যবহৃত হয়: parentNode একটি নির্দিষ্ট নোডের একক প্যারেন্ট নোডটি রিটার্ন করে, অন্যদিকে childNodes তার সমস্ত নিকটবর্তী চাইল্ড নোডের একটি লাইভ NodeList রিটার্ন করে । মূল পার্থক্য হলো parentNodeট্রি-এর উপরের দিকে যায় (১টি এলিমেন্ট), যেখানে childNodesনিচের দিকে যায় (সব ধরনের নোডের একটি সংগ্রহ
 */

/*
জাভাস্ক্রিপ্টে ` document.createElement () ` মেথডটি মেমরিতে ডায়নামিকভাবে একটি নতুন HTML এলিমেন্ট নোড তৈরি করতে ব্যবহৃত হয়। এই এলিমেন্টটি স্বয়ংক্রিয়ভাবে ওয়েবপেজে যুক্ত হয় না এবং এটিকে দৃশ্যমান করার জন্য`appendChild()` বা `append()`- এর মতো মেথড ব্যবহার করে ডকুমেন্ট অবজেক্ট মডেল (DOM)-এর কোনো বিদ্যমান এলিমেন্টের সাথে যুক্ত করতে হয়।

nODElist v/s htmlCooection 
*/


