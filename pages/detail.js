let card=[
  {id:1,title:"Product 1",price:7000,pic:"../pics/l1.jfif",des:"best product",line:"Anakin Skywalker Was Weak I Destroyed Him"},
  {id:2,title:"Product 2",price:6000,pic:"../pics/l2.jfif",des:"best product",line:"Anakin Skywalker Was Weak I Destroyed Him"},
  {id:3,title:"Product 3",price:8000,pic:"../pics/l3.jfif",des:"best product",line:"Anakin Skywalker Was Weak I Destroyed Him"}
]
let urldata=new URLSearchParams(window.location.search)

let urlid=urldata.get("id")
let product=card.find(item => item.id==urlid)
let quantity=1;
let price=product.price
let cart=[
];
 
document.write(`
  <div class="container">
    <div class="row">
        <div class="col-md-8">
            <img src='${product.pic}' class='w-100' >
        </div>
        <div class="col-md-4">
            <h1>${product.title}</h1>
            <h6>${product.line}.</h6>
            <h3>${product.des}</h3>
            <h5 id='price'></h5>
            <br>
            <br>

            <button class="btn 1" onclick='minus ()'><i class="fa-solid fa-minus fa-beat" style="color: rgb(185, 75, 75);"></i></button>
             
            <span id="quantity"></span>
            
            <button class="btn 1" onclick='plus()'><i class="fa-solid fa-plus fa-beat-fade" style="color: rgb(0, 0, 0);"></i></button>
<hr>
<button class="btn btn-info"onclick='addtocart()'>Add to cart</button>
        </div>
    </div>
</div>
  `)
   document.getElementById("quantity").innerText=quantity
   document.getElementById("price").innerText=price


function plus(){
quantity++;
uiupdate()
  }
  function minus(){
if(quantity==0){
quantity=0
}
else{
  quantity--;
uiupdate()
}



  }

 function uiupdate(){
  document.getElementById("quantity").innerText=quantity
  document.getElementById('price').innerText=price*quantity
 }
 function addtocart(){
  if(quantity>0){

    cart.push(
      {
        title:product.title,
        des:product.des,
        quantity:quantity,
        price:product.price
      }
    )
    document.getElementById("cart").innerText=cart.length
    uiupdate()

  }
  else{
    alert("please increase your quantity")
  }
 }
 console.log(cart)