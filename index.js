// DOM
// text
// html
// style
// values
let phoneNameEdit = document.querySelector("#phoneNameEdit");
let phonePriceEdit = document.querySelector("#phonePriceEdit");
let phoneQtyEdit = document.querySelector("#phoneQtyEdit");
let phoneIndexToEdit = null;
let phones = [
  { name: "iPhone x", price: 400, qty: 3 },
  { name: "iPhone 11", price: 500, qty: 5 },
  { name: "iPhone 12", price: 600, qty: 7 },
];

// show phones------------------------------------
//استخدمت innerHtml عشان اضيف elements جوه  html

//let phone = phones[2]; هنا في خاله مش هستخدم for eachوهطبع عنصر عنصر من الarray

//ادخل جوه tbody الي انا مسكته فوق وضيفلي القيم الي انا جبتها من array
let showPhones = () => {
  let tbody = document.querySelector("table tbody");

  //هستخدم for each عشان اطبق علي كل فون موجود في array
  //احنا عارفين انه for each بتاخد arrow function
  //هنا الfor each هترجعلي قيمتين العنصر ومكانه
  // tbody.innerHTML = ''; // console.clear()نضفلي البدي قبل الداتا الجديده
  tbody.innerHTML = "";
  phones.forEach((phone, index) => {
    //ميزة `` انه اقدر اضيف اي داتا عادي من غير ما تعملي ايرور زي ما هنا ضيفت tr كامل
    tbody.innerHTML += `
    <tr>
      <td>${index + 1}</td>
      <td>${phone.name}</td>
      <td>${phone.price} $</td>
      <td>${phone.qty} </td>
      <td>${phone.price * phone.qty} $</td>
      <td>
        <button class="btn btn-info" onclick="openModal(${index})">Edit Phone</button>
        <button onclick="removePhone(${index})" class="btn btn-danger">Remove Phone</button>
      </td>
    </tr> 
  `;
  });
};
//عملتinvoke  هنا عالطول لfunction عشان مالهاش لازمه اعمل زرار عشان يعرض هو تلقائي اول ما اليوزر يدخل هيلاقي الداتا موجود ويبدأ crud عليها
showPhones();

//remove phone -------------------------------------------------------------------
//paramters انا معلومه ببعتها لfunction عشان استخدمها في باقي الكود جواها
//index اصلا انا مررته علي function remove فوق عشان تاخده معاها فاقدر احدد انهي رقم فون همسحه
//هنا indextodelet غير index الي فوق مالهمش علاقه ببعض الي تحت مستنيه قيمه مش شرط تكون نفس الاسم بس هاخد القيم من function زاديها name استخدمها في باقي الكود الي تحت
let removePhone = (indexToDelete) => {
  //هنا بنتاكد من اليوزر انت عايز تمسح فعلا الفون دا ولا لا
  let deleteConfirmid = confirm("Are you sure ?");
  if (deleteConfirmid == true) {
    phones.splice(indexToDelete, 1);
    showPhones();
  }
};

//-------------------------------------------------------------------------

let addNewPhone = () => {
  let phoneName = document.querySelector("#phoneName");
  let phonePrice = document.querySelector("#phonePrice");
  let phoneQty = document.querySelector("#phoneQty");

  let newPhone = {
    name: phoneName.value,
    //+ عشان اي قيم بتيجي علي شكل string
    price: +phonePrice.value,
    qty: +phoneQty.value,
  };

  phones.push(newPhone);
  showPhones();

  //عشان افضي الداتا في الاinputs
  phoneName.value = "";
  phonePrice.value = "";
  phoneQty.value = "";
};

// edit phones----------------------------
let openModal = (indexToEdit) => {
  phoneIndexToEdit = indexToEdit;
  let phoneWantToEdit = phones[indexToEdit];
  let myModal = document.querySelector(".myModal");
  myModal.style.display = "flex";
  //هنا انا عملت import لداتا الinputs عن طريق id كدا انا معايا ال3 inputs

  phoneNameEdit.value = phoneWantToEdit.name;
  //مش داphoneWantToEdit عباره object يبقي هستخدم . عشان اوصل للkeys
  phonePriceEdit.value = phoneWantToEdit.price;
  phoneQtyEdit.value = phoneWantToEdit.qty;
};

let ubdateData = () => {
  let newPhone = {
    name: phoneNameEdit.value,
    price: phonePriceEdit.value,
    qty: phoneQtyEdit.value,
  };

  phones[phoneIndexToEdit] = newPhone;
  showPhones();
  closeModal();
  alert('phone edited successfully')
};

closeModal = () => {
  let myModal = document.querySelector(".myModal");
  myModal.style.display = "none";
};

//important!!!!!!!!!!---
//حاليا لو جربت انه ابدأ اعدل علي القيم هتختتفي ال
// modal بمجرد انه ادوس click لانه الكليكات بتتضاعف يعني بتخترق الطبقات زي الرصاصه وهنا اسمه
//التضاعف يعني propagation
//عشان امنع التضاعف هعمل الاتي
//باجي عند الdiv نفسها واعمل
//-------------------------------------------------------------------------
//task in session-----
//show and hide password--
